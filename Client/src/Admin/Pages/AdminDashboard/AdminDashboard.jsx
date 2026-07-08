import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./AdminDashboard.module.css";

const AdminDashboard = () => {

  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {

      setLoading(true);

      const res = await axios.get("http://localhost:5000/admin/dashboard");

      setStats(res.data);

    } catch (err) {

      console.log(err);
      alert("Failed to load dashboard");

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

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

        <div className={style.header}>

          <span className={style.badge}>Plug-On Admin</span>

          <h2 className={style.title}>Admin Dashboard</h2>

          <p className={style.subtitle}>
            Monitor platform statistics, user activity, and system performance.
          </p>

        </div>

        <div className={style.statsGrid}>

          <div className={style.statCard}>
            <h4>Total Users</h4>
            <span>{stats.totalUsers || 0}</span>
          </div>

          <div className={style.statCard}>
            <h4>Charging Stations</h4>
            <span>{stats.totalStations || 0}</span>
          </div>

          <div className={style.statCard}>
            <h4>Part Shops</h4>
            <span>{stats.totalShops || 0}</span>
          </div>

          <div className={style.statCard}>
            <h4>Total Complaints</h4>
            <span>{stats.totalComplaints || 0}</span>
          </div>

          <div className={style.statCard}>
            <h4>Total Bookings</h4>
            <span>{stats.totalBookings || 0}</span>
          </div>

          <div className={style.statCard}>
            <h4>Total Parts</h4>
            <span>{stats.totalParts || 0}</span>
          </div>

        </div>

      </div>

    </div>

  );
};

export default AdminDashboard;