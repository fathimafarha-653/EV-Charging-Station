import axios from "axios";
import React, { useEffect, useState } from "react";
import style from "./Mybookings.module.css";

const Mybookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    const id = sessionStorage.getItem("uid");

    try {
      const res = await axios.get(`http://localhost:5000/mybookedslots/${id}`);
      setBookings(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const getStatusClass = (status) => {
    const s = String(status).toLowerCase();

    if (s === "confirmed" || s === "booked" || s === "success") {
      return style.success;
    }

    if (s === "pending") {
      return style.pending;
    }

    if (s === "cancelled" || s === "rejected" || s === "failed") {
      return style.danger;
    }

    return style.defaultStatus;
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Booking Center</span>
          <h2 className={style.title}>My Bookings</h2>
          <p className={style.subtitle}>
            View all your EV charging slot bookings and track their current status.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className={style.emptyCard}>
            <div className={style.emptyIcon}>⚡</div>
            <h3>No bookings found</h3>
            <p>You have not booked any charging slots yet.</p>
          </div>
        ) : (
          <div className={style.grid}>
            {bookings.map((b) => (
              <div key={b._id} className={style.card}>
                <div className={style.cardTop}>
                  <div>
                    <h3 className={style.stationName}>
                      {b.chargingstationId?.chargingstationName || "Charging Station"}
                    </h3>
                    <p className={style.bookingDate}>
                      Booking Date: {b.bookingDate || "N/A"}
                    </p>
                  </div>

                  <span className={`${style.status} ${getStatusClass(b.status)}`}>
                    {b.status || "Unknown"}
                  </span>
                </div>

                <div className={style.infoGrid}>
                  <div className={style.infoBox}>
                    <span className={style.label}>Start Time</span>
                    <span className={style.value}>{b.startTime || "N/A"}</span>
                  </div>

                  <div className={style.infoBox}>
                    <span className={style.label}>End Time</span>
                    <span className={style.value}>{b.endTime || "N/A"}</span>
                  </div>

                  <div className={style.infoBox}>
                    <span className={style.label}>Amount</span>
                    <span className={style.value}>₹{b.amount || 0}</span>
                  </div>

                  <div className={style.infoBox}>
                    <span className={style.label}>Booking ID</span>
                    <span className={style.value}>{b._id?.slice(-6) || "N/A"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mybookings;