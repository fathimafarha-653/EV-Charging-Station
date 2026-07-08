import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./VerifyPartShop.module.css";

const VerifyPartShop = () => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchShops = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/admin/verify-partshop");

      const sorted = (res.data.data || []).sort((a, b) =>
        (a.shopName || "").localeCompare(b.shopName || "")
      );

      setShops(sorted);
    } catch (err) {
      console.log(err);
      alert("Failed to load shops");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShops();
  }, []);

  const handleAccept = async (id) => {
    try {
      await axios.put(`http://localhost:5000/admin/verify-partshop/accept/${id}`);
      alert("Shop accepted successfully");
      fetchShops();
    } catch (err) {
      console.log(err);
      alert("Failed to accept shop");
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`http://localhost:5000/admin/verify-partshop/reject/${id}`);
      alert("Shop rejected successfully");
      fetchShops();
    } catch (err) {
      console.log(err);
      alert("Failed to reject shop");
    }
  };

  const pendingShops = shops.filter((item) => item.shopStatus === 0);
  const acceptedShops = shops.filter((item) => item.shopStatus === 1);
  const rejectedShops = shops.filter((item) => item.shopStatus === 2);

  const renderTable = (data, type) => {
    return (
      <div className={style.tableWrapper}>
        <table className={style.shopTable}>
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Shop Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>District</th>
              <th>Place</th>
              <th>Proof</th>
              {type === "pending" ? <th>Action</th> : <th>Status</th>}
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td className={style.shopName}>{item.shopName}</td>
                  <td>{item.shopEmail}</td>
                  <td>{item.shopContact}</td>
                  <td>{item.districtName}</td>
                  <td>{item.placeName}</td>
                  <td>
                    {item.shopProof ? (
                      <a
                        href={`http://localhost:5000${item.shopProof}`}
                        target="_blank"
                        rel="noreferrer"
                        className={style.proofLink}
                      >
                        View Proof
                      </a>
                    ) : (
                      <span className={style.noProof}>No Proof</span>
                    )}
                  </td>

                  {type === "pending" ? (
                    <td>
                      <div className={style.tableActions}>
                        <button
                          className={style.acceptBtn}
                          onClick={() => handleAccept(item._id)}
                        >
                          Accept
                        </button>
                        <button
                          className={style.rejectBtn}
                          onClick={() => handleReject(item._id)}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  ) : (
                    <td>
                      <span
                        className={`${style.statusBadge} ${type === "accepted"
                            ? style.acceptedBadge
                            : style.rejectedBadge
                          }`}
                      >
                        {type === "accepted" ? "Accepted" : "Rejected"}
                      </span>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className={style.emptyState}>
                  No shops found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading part shops...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Admin</span>
          <h2 className={style.title}>Verify Part Shops</h2>
          <p className={style.subtitle}>
            Review registered EV part shops and manage approval, rejection, and
            verification status from the admin dashboard.
          </p>
        </div>

        <div className={style.statsGrid}>
          <div className={style.statCard}>
            <h4>Pending</h4>
            <span>{pendingShops.length}</span>
          </div>

          <div className={style.statCard}>
            <h4>Accepted</h4>
            <span>{acceptedShops.length}</span>
          </div>

          <div className={style.statCard}>
            <h4>Rejected</h4>
            <span>{rejectedShops.length}</span>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Pending Shops</h3>
            <span className={style.countBadge}>{pendingShops.length} Shops</span>
          </div>
          {renderTable(pendingShops, "pending")}
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Accepted Shops</h3>
            <span className={style.countBadge}>{acceptedShops.length} Shops</span>
          </div>
          {renderTable(acceptedShops, "accepted")}
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Rejected Shops</h3>
            <span className={style.countBadge}>{rejectedShops.length} Shops</span>
          </div>
          {renderTable(rejectedShops, "rejected")}
        </div>
      </div>
    </div>
  );
};

export default VerifyPartShop;