import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import style from './DashBoard.module.css';

const DashBoard = () => {
  const [parts, setParts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const shopId = sessionStorage.getItem('sid');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    if (!shopId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const [partsRes, bookingsRes] = await Promise.all([
        axios.get(`http://localhost:5000/parts/${shopId}`),
        axios.get(`http://localhost:5000/partsshop/bookings/${shopId}`)
      ]);

      setParts(partsRes.data.partsData || []);
      setBookings(bookingsRes.data.bookingData || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const dashboardData = useMemo(() => {
    let totalParts = parts.length;
    let totalBookings = bookings.length;
    let totalRevenue = 0;
    let deliveredOrders = 0;
    let pendingOrders = 0;
    let packedOrders = 0;
    let shippedOrders = 0;
    let outForDelivery = 0;
    let totalItemsSold = 0;

    bookings.forEach((booking) => {
      totalRevenue += Number(booking.bookingAmount || 0);

      (booking.cartItems || []).forEach((cart) => {
        totalItemsSold += Number(cart.cartQuantity || 0);

        if (cart.cartStatus === 6) deliveredOrders += 1;
        else if (cart.cartStatus === 5) outForDelivery += 1;
        else if (cart.cartStatus === 4) shippedOrders += 1;
        else if (cart.cartStatus === 3) packedOrders += 1;
        else pendingOrders += 1;
      });
    });

    return {
      totalParts,
      totalBookings,
      totalRevenue,
      deliveredOrders,
      pendingOrders,
      packedOrders,
      shippedOrders,
      outForDelivery,
      totalItemsSold
    };
  }, [parts, bookings]);

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate))
      .slice(0, 5);
  }, [bookings]);

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading dashboard...</div>
        </div>
      </div>
    );
  }

  if (!shopId) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.emptyCard}>
            <h3>No session found</h3>
            <p>Please login again to view dashboard.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Shop Panel</span>
          <h2 className={style.title}>Dashboard</h2>
          <p className={style.subtitle}>
            Overview of your shop performance, orders, sales, and delivery reports.
          </p>
        </div>

        <div className={style.statsGrid}>
          <div className={style.statCard}>
            <span className={style.statLabel}>Total Parts</span>
            <h3 className={style.statValue}>{dashboardData.totalParts}</h3>
          </div>

          <div className={style.statCard}>
            <span className={style.statLabel}>Total Bookings</span>
            <h3 className={style.statValue}>{dashboardData.totalBookings}</h3>
          </div>

          <div className={style.statCard}>
            <span className={style.statLabel}>Delivered Items</span>
            <h3 className={style.statValue}>{dashboardData.deliveredOrders}</h3>
          </div>

          <div className={style.statCard}>
            <span className={style.statLabel}>Pending Items</span>
            <h3 className={style.statValue}>{dashboardData.pendingOrders}</h3>
          </div>

          <div className={style.statCard}>
            <span className={style.statLabel}>Items Sold</span>
            <h3 className={style.statValue}>{dashboardData.totalItemsSold}</h3>
          </div>

          <div className={style.statCard}>
            <span className={style.statLabel}>Total Revenue</span>
            <h3 className={style.statValue}>₹{dashboardData.totalRevenue}</h3>
          </div>
        </div>

        <div className={style.reportGrid}>
          <div className={style.reportCard}>
            <h3 className={style.cardTitle}>Order Status Report</h3>

            <div className={style.reportList}>
              <div className={style.reportRow}>
                <span>Pending / Waiting</span>
                <strong>{dashboardData.pendingOrders}</strong>
              </div>

              <div className={style.reportRow}>
                <span>Packed</span>
                <strong>{dashboardData.packedOrders}</strong>
              </div>

              <div className={style.reportRow}>
                <span>Shipped</span>
                <strong>{dashboardData.shippedOrders}</strong>
              </div>

              <div className={style.reportRow}>
                <span>Out for Delivery</span>
                <strong>{dashboardData.outForDelivery}</strong>
              </div>

              <div className={style.reportRow}>
                <span>Delivered</span>
                <strong>{dashboardData.deliveredOrders}</strong>
              </div>
            </div>
          </div>

          <div className={style.reportCard}>
            <h3 className={style.cardTitle}>Parts Summary</h3>

            {parts.length === 0 ? (
              <p className={style.emptyText}>No parts added yet.</p>
            ) : (
              <div className={style.partsList}>
                {parts.slice(0, 5).map((part) => (
                  <div className={style.partRow} key={part._id}>
                    <div>
                      <p className={style.partName}>{part.partsName}</p>
                      <span className={style.partMeta}>₹{part.partsPrice}</span>
                    </div>
                    <span className={style.tag}>Active</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.cardTitle}>Recent Bookings</h3>
            <span className={style.smallBadge}>{recentBookings.length} Latest</span>
          </div>

          {recentBookings.length === 0 ? (
            <p className={style.emptyText}>No bookings available.</p>
          ) : (
            <div className={style.tableWrapper}>
              <table className={style.table}>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Customer</th>
                    <th>Total Amount</th>
                    <th>Items</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking._id}>
                      <td>{booking._id}</td>
                      <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
                      <td>{booking.userId?.userName || 'N/A'}</td>
                      <td>₹{booking.bookingAmount}</td>
                      <td>{booking.cartItems?.length || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashBoard;