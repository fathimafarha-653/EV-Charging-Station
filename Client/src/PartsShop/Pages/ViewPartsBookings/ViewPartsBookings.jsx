import axios from 'axios';
import React, { useEffect, useState } from 'react';
import style from './ViewPartsBookings.module.css';

const ViewPartsBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const shopId = sessionStorage.getItem('sid');
      const res = await axios.get(`http://localhost:5000/partsshop/bookings/${shopId}`);
      setBookings(res.data.bookingData || []);
    } catch (err) {
      console.log(err);
    }
  };

  const updateCartStatus = async (cartId, status) => {
    try {
      await axios.put(`http://localhost:5000/partsshop/cartstatus/${cartId}`, {
        status,
      });
      loadBookings();
    } catch (err) {
      console.log(err);
      alert('Failed to update status');
    }
  };

  const getStatusText = (status) => {
    if (status === 2) return 'Paid';
    if (status === 3) return 'Packed';
    if (status === 4) return 'Shipped';
    if (status === 5) return 'Out for Delivery';
    if (status === 6) return 'Delivered';
    return 'Waiting for Payment';
  };

  const getStatusClass = (status) => {
    if (status === 2) return style.paid;
    if (status === 3) return style.packed;
    if (status === 4) return style.shipped;
    if (status === 5) return style.delivery;
    if (status === 6) return style.delivered;
    return style.pending;
  };

  const renderAction = (cart) => {
    if (cart.cartStatus === 2) {
      return (
        <button
          className={style.actionBtn}
          onClick={() => updateCartStatus(cart._id, 3)}
        >
          Mark as Packed
        </button>
      );
    }

    if (cart.cartStatus === 3) {
      return (
        <button
          className={style.actionBtn}
          onClick={() => updateCartStatus(cart._id, 4)}
        >
          Mark as Shipped
        </button>
      );
    }

    if (cart.cartStatus === 4) {
      return (
        <button
          className={style.actionBtn}
          onClick={() => updateCartStatus(cart._id, 5)}
        >
          Out for Delivery
        </button>
      );
    }

    if (cart.cartStatus === 5) {
      return (
        <button
          className={style.actionBtn}
          onClick={() => updateCartStatus(cart._id, 6)}
        >
          Mark as Delivered
        </button>
      );
    }

    if (cart.cartStatus === 6) {
      return <span className={`${style.statusBadge} ${style.delivered}`}>Delivered</span>;
    }

    return <span className={`${style.statusBadge} ${style.pending}`}>Waiting for Payment</span>;
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Shop Panel</span>
          <h2 className={style.title}>Parts Bookings</h2>
          <p className={style.subtitle}>
            Track customer orders and update delivery progress for booked spare parts.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className={style.emptyCard}>
            <h3>No bookings found</h3>
            <p>Your parts bookings will appear here once customers place orders.</p>
          </div>
        ) : (
          bookings.map((booking) => (
            <div key={booking._id} className={style.bookingCard}>
              <div className={style.orderSummary}>
                <div className={style.summaryItem}>
                  <span className={style.summaryLabel}>Order ID</span>
                  <span className={style.summaryValue}>{booking._id}</span>
                </div>

                <div className={style.summaryItem}>
                  <span className={style.summaryLabel}>Date</span>
                  <span className={style.summaryValue}>
                    {new Date(booking.bookingDate).toLocaleDateString()}
                  </span>
                </div>

                <div className={style.summaryItem}>
                  <span className={style.summaryLabel}>Customer</span>
                  <span className={style.summaryValue}>
                    {booking.userId?.userName || 'N/A'}
                  </span>
                </div>

                <div className={style.summaryItem}>
                  <span className={style.summaryLabel}>Total Amount</span>
                  <span className={style.amount}>₹{booking.bookingAmount}</span>
                </div>
              </div>

              <div className={style.tableWrapper}>
                <table className={style.bookingTable}>
                  <thead>
                    <tr>
                      <th>SNO</th>
                      <th>Photo</th>
                      <th>Product</th>
                      <th>Qty</th>
                      <th>Amount</th>
                      <th>Status / Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {booking.cartItems.map((cart, index) => (
                      <tr key={cart._id}>
                        <td>{index + 1}</td>

                        <td>
                          {cart.partsId?.partsPhoto ? (
                            <img
                              src={`http://localhost:5000${cart.partsId.partsPhoto}`}
                              alt="part"
                              className={style.partImage}
                            />
                          ) : (
                            <span className={style.noImage}>No Image</span>
                          )}
                        </td>

                        <td>
                          <div className={style.productBlock}>
                            <span className={style.productName}>
                              {cart.partsId?.partsName || 'Unknown Part'}
                            </span>
                            <span className={style.productDetails}>
                              {cart.partsId?.partsDetails || 'No details available'}
                            </span>
                            <span className={style.productPrice}>
                              ₹{cart.partsId?.partsPrice || 0}
                            </span>
                          </div>
                        </td>

                        <td>{cart.cartQuantity}</td>

                        <td className={style.rowAmount}>
                          ₹{Number(cart.cartQuantity) * Number(cart.partsId?.partsPrice || 0)}
                        </td>

                        <td>
                          <div className={style.actionArea}>
                            <span className={`${style.statusBadge} ${getStatusClass(cart.cartStatus)}`}>
                              {getStatusText(cart.cartStatus)}
                            </span>
                            <div className={style.actionSpacing}>{renderAction(cart)}</div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ViewPartsBookings;