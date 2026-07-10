import axios from 'axios';
import React, { useEffect, useState } from 'react';
import style from './viewBooking.module.css';

const ViewBooking = () => {
  const [booking, setBooking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cid = sessionStorage.getItem('cid');
    if (!cid) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:5000/booking-by-station/${cid}`)
      .then((res) => {
        setBooking(res.data.data || []);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading bookings...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Station Panel</span>
          <h2 className={style.title}>View Bookings</h2>
          <p className={style.subtitle}>
            Track all user bookings for your charging station and monitor slot timings.
          </p>
        </div>

        <div className={style.statsRow}>
          <div className={style.statCard}>
            <span className={style.statLabel}>Total Bookings</span>
            <h3 className={style.statValue}>{booking.length}</h3>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Booking List</h3>
            <span className={style.countBadge}>{booking.length} Records</span>
          </div>

          {booking.length === 0 ? (
            <div className={style.emptyState}>
              <h3>No bookings found</h3>
              <p>Your charging station bookings will appear here.</p>
            </div>
          ) : (
            <div className={style.tableWrapper}>
              <table className={style.bookingTable}>
                <thead>
                  <tr>
                    <th>Sl No</th>
                    <th>User Name</th>
                    <th>Booking Date</th>
                    <th>Booking Time</th>
                    <th>Start Time</th>
                    <th>End Time</th>
                  </tr>
                </thead>
                <tbody>
                  {booking.map((d, index) => (
                    <tr key={d._id}>
                      <td>{index + 1}</td>
                      <td className={style.userCell}>{d.userName || 'N/A'}</td>
                      <td>{formatDate(d.bookingDate)}</td>
                      <td>{d.bookingTime || 'N/A'}</td>
                      <td>{d.startTime || 'N/A'}</td>
                      <td>{d.endTime || 'N/A'}</td>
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

export default ViewBooking;