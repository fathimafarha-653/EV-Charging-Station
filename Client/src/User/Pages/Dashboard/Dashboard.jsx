import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import style from './Dashboard.module.css';

const Dashboard = () => {
  const uid = sessionStorage.getItem('uid');
  const userName = sessionStorage.getItem('userName');

  const [loading, setLoading] = useState(true);

  const [chargingBookings, setChargingBookings] = useState([]);
  const [partsBookings, setPartsBookings] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  const [stats, setStats] = useState({
    totalChargingBookings: 0,
    totalPartsOrders: 0,
    totalCartItems: 0,
    totalSpent: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    if (!uid) return;

    setLoading(true);

    try {
      const [chargingRes, partsRes, cartRes] = await Promise.all([
        axios.get(`http://localhost:5000/mybookedslots/${uid}`),
        axios.get(`http://localhost:5000/user/partsbookings/${uid}`),
        axios.get(`http://localhost:5000/parts/cart/${uid}`),
      ]);

      const chargingData = chargingRes.data.data || [];
      const partsData = partsRes.data.bookingData || [];
      const cartData = cartRes.data.cartData || [];

      setChargingBookings(chargingData);
      setPartsBookings(partsData);
      setCartItems(cartData);

      const chargingSpent = chargingData.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
      );

      const partsSpent = partsData.reduce(
        (sum, item) => sum + Number(item.bookingAmount || 0),
        0
      );

      const totalCartQty = cartData.reduce(
        (sum, item) => sum + Number(item.cartQuantity || 0),
        0
      );

      setStats({
        totalChargingBookings: chargingData.length,
        totalPartsOrders: partsData.length,
        totalCartItems: totalCartQty,
        totalSpent: chargingSpent + partsSpent,
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const getChargingStatusText = (status) => {
    if (status === 0) return 'Pending';
    if (status === 1) return 'Confirmed';
    if (status === 2) return 'Completed';
    if (status === 3) return 'Cancelled';
    return status || 'N/A';
  };

  const getPartsStatusText = (status) => {
    if (status === 1) return 'Payment Pending';
    if (status === 2) return 'Payment Completed';
    if (status === 3) return 'Booking Completed';
    return 'N/A';
  };

  const recentCharging = chargingBookings.slice(0, 3);
  const recentParts = partsBookings.slice(0, 3);

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.hero}>
          <div>
            <span className={style.badge}>User Dashboard</span>
            <h1 className={style.title}>Welcome back{userName ? `, ${userName}` : ''}</h1>
            <p className={style.subtitle}>
              Track your charging activity, parts orders, cart items, and recent bookings in one place.
            </p>
          </div>

          <button className={style.refreshBtn} onClick={loadDashboard}>
            Refresh
          </button>
        </div>

        <div className={style.statsGrid}>
          <div className={style.statCard}>
            <div className={style.statIcon}>⚡</div>
            <div>
              <p className={style.statLabel}>Charging Bookings</p>
              <h3 className={style.statValue}>{stats.totalChargingBookings}</h3>
            </div>
          </div>

          <div className={style.statCard}>
            <div className={style.statIcon}>🛒</div>
            <div>
              <p className={style.statLabel}>Cart Items</p>
              <h3 className={style.statValue}>{stats.totalCartItems}</h3>
            </div>
          </div>

          <div className={style.statCard}>
            <div className={style.statIcon}>📦</div>
            <div>
              <p className={style.statLabel}>Parts Orders</p>
              <h3 className={style.statValue}>{stats.totalPartsOrders}</h3>
            </div>
          </div>

          <div className={style.statCard}>
            <div className={style.statIcon}>💰</div>
            <div>
              <p className={style.statLabel}>Total Spent</p>
              <h3 className={style.statValue}>₹{stats.totalSpent}</h3>
            </div>
          </div>
        </div>

        <div className={style.quickGrid}>
          <Link to="/user/viewchargingstation" className={style.quickCard}>
            <span>🔋</span>
            <div>
              <h3>Find Charging Stations</h3>
              <p>Search nearby EV stations and book slots.</p>
            </div>
          </Link>

          <Link to="/user/viewshop" className={style.quickCard}>
            <span>🏪</span>
            <div>
              <h3>Search Shops</h3>
              <p>Browse EV parts shops by district and place.</p>
            </div>
          </Link>

          <Link to="/user/viewshop" className={style.quickCard}>
            <span>🔧</span>
            <div>
              <h3>Search Parts</h3>
              <p>Find EV spare parts and add them to cart.</p>
            </div>
          </Link>

          <Link to="/user/mypartscart" className={style.quickCard}>
            <span>🛍️</span>
            <div>
              <h3>Open My Cart</h3>
              <p>Review selected items and proceed to checkout.</p>
            </div>
          </Link>
        </div>

        <div className={style.sectionGrid}>
          <div className={style.panel}>
            <div className={style.panelHeader}>
              <h2>Recent Charging Bookings</h2>
              <Link to="/user/mybookings" className={style.viewAll}>
                View All
              </Link>
            </div>

            {recentCharging.length === 0 ? (
              <div className={style.emptyBox}>No charging bookings yet</div>
            ) : (
              <div className={style.list}>
                {recentCharging.map((item) => (
                  <div key={item._id} className={style.listCard}>
                    <div className={style.listTop}>
                      <h3>{item.chargingstationId?.chargingstationName || 'Charging Station'}</h3>
                      <span className={style.statusBadge}>
                        {getChargingStatusText(item.status)}
                      </span>
                    </div>
                    <p>Date: {item.bookingDate || 'N/A'}</p>
                    <p>Time: {item.startTime || 'N/A'} - {item.endTime || 'N/A'}</p>
                    <p>Amount: ₹{item.amount || 0}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={style.panel}>
            <div className={style.panelHeader}>
              <h2>Recent Parts Orders</h2>
              <Link to="/user/mypartsbookings" className={style.viewAll}>
                View All
              </Link>
            </div>

            {recentParts.length === 0 ? (
              <div className={style.emptyBox}>No parts orders yet</div>
            ) : (
              <div className={style.list}>
                {recentParts.map((item) => (
                  <div key={item._id} className={style.listCard}>
                    <div className={style.listTop}>
                      <h3>Order #{item._id?.slice(-6)}</h3>
                      <span className={style.statusBadge}>
                        {getPartsStatusText(item.bookingStatus)}
                      </span>
                    </div>
                    <p>
                      Date:{' '}
                      {item.bookingDate
                        ? new Date(item.bookingDate).toLocaleDateString()
                        : 'N/A'}
                    </p>
                    <p>Total Amount: ₹{item.bookingAmount || 0}</p>
                    <p>Items: {item.cartItems?.length || 0}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={style.bottomPanel}>
          <div className={style.panelHeader}>
            <h2>Cart Preview</h2>
            <Link to="/user/mypartscart" className={style.viewAll}>
              Open Cart
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <div className={style.emptyBox}>Your cart is empty</div>
          ) : (
            <div className={style.cartGrid}>
              {cartItems.slice(0, 4).map((item) => (
                <div key={item._id} className={style.cartCard}>
                  <h3>{item.partsId?.partsName || 'Part Item'}</h3>
                  <p>Price: ₹{item.partsId?.partsPrice || 0}</p>
                  <p>Quantity: {item.cartQuantity || 0}</p>
                  <p>
                    Total: ₹
                    {Number(item.partsId?.partsPrice || 0) * Number(item.cartQuantity || 0)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;