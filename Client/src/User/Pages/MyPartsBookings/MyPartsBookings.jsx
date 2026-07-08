import axios from 'axios';
import React, { useEffect, useState } from 'react';
import style from './MyPartsBookings.module.css';

const MyPartsBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const userId = sessionStorage.getItem('uid');
      const res = await axios.get(`http://localhost:5000/user/partsbookings/${userId}`);
      setBookings(res.data.bookingData || []);
    } catch (err) {
      console.log(err);
    }
  };

  const getBookingStatus = (status) => {
    if (status === 1) return 'Payment Pending';
    if (status === 2) return 'Payment Completed';
    if (status === 3) return 'Booking Completed';
    return 'N/A';
  };

  const getBookingStatusClass = (status) => {
    if (status === 1) return style.pending;
    if (status === 2) return style.success;
    if (status === 3) return style.completed;
    return style.defaultStatus;
  };

  const getCartStatus = (status) => {
    if (status === 0) return 'In Cart';
    if (status === 1) return 'Payment Pending';
    if (status === 2) return 'Payment Successful';
    if (status === 3) return 'Packed';
    if (status === 4) return 'Shipped';
    if (status === 5) return 'Out for Delivery';
    if (status === 6) return 'Delivered';
    return 'N/A';
  };

  const getCartStatusClass = (status) => {
    if (status === 1) return style.pending;
    if (status === 2) return style.success;
    if (status === 3 || status === 4 || status === 5) return style.processing;
    if (status === 6) return style.completed;
    return style.defaultStatus;
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Parts Orders</span>
          <h2 className={style.title}>My Parts Bookings</h2>
          <p className={style.subtitle}>
            Track your spare parts orders, payment status, and delivery progress.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className={style.emptyCard}>
            <div className={style.emptyIcon}>🛒</div>
            <h3>No bookings found</h3>
            <p>You have not placed any spare parts orders yet.</p>
          </div>
        ) : (
          <div className={style.orderList}>
            {bookings.map((booking) => (
              <div key={booking._id} className={style.orderCard}>
                <div className={style.orderHeader}>
                  <div className={style.orderInfo}>
                    <div className={style.infoChip}>
                      <span className={style.infoLabel}>Order Number</span>
                      <span className={style.infoValue}>#{booking._id}</span>
                    </div>

                    <div className={style.infoChip}>
                      <span className={style.infoLabel}>Date</span>
                      <span className={style.infoValue}>
                        {booking.bookingDate
                          ? new Date(booking.bookingDate).toLocaleDateString()
                          : 'N/A'}
                      </span>
                    </div>

                    <div className={style.infoChip}>
                      <span className={style.infoLabel}>Total Amount</span>
                      <span className={style.infoValue}>₹{booking.bookingAmount || 0}</span>
                    </div>
                  </div>

                  <span
                    className={`${style.statusBadge} ${getBookingStatusClass(
                      booking.bookingStatus
                    )}`}
                  >
                    {getBookingStatus(booking.bookingStatus)}
                  </span>
                </div>

                <div className={style.itemsList}>
                  {booking.cartItems?.map((item, index) => (
                    <div key={item._id} className={style.itemCard}>
                      <div className={style.itemLeft}>
                        <div className={style.itemIndex}>{index + 1}</div>

                        <div className={style.imageWrap}>
                          {item.partsId?.partsPhoto ? (
                            <img
                              src={`http://localhost:5000${item.partsId.partsPhoto}`}
                              alt={item.partsId?.partsName || 'part'}
                              className={style.productImage}
                            />
                          ) : (
                            <div className={style.noImage}>No Image</div>
                          )}
                        </div>

                        <div className={style.productDetails}>
                          <h3>{item.partsId?.partsName || 'Unnamed Part'}</h3>
                          <p>{item.partsId?.partsDetails || 'No details available'}</p>
                          <span className={style.price}>
                            ₹{item.partsId?.partsPrice || 0}
                          </span>
                        </div>
                      </div>

                      <div className={style.itemRight}>
                        <div className={style.metaBox}>
                          <span className={style.metaLabel}>Qty</span>
                          <span className={style.metaValue}>{item.cartQuantity}</span>
                        </div>

                        <div className={style.metaBox}>
                          <span className={style.metaLabel}>Amount</span>
                          <span className={style.metaValue}>
                            ₹
                            {Number(item.cartQuantity) *
                              Number(item.partsId?.partsPrice || 0)}
                          </span>
                        </div>

                        <div className={style.metaBox}>
                          <span className={style.metaLabel}>Tracking</span>
                          <span
                            className={`${style.smallStatus} ${getCartStatusClass(
                              item.cartStatus
                            )}`}
                          >
                            {getCartStatus(item.cartStatus)}
                          </span>
                        </div>

                        
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPartsBookings;