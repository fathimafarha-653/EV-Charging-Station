import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./VerifyChargingStation.module.css";

const VerifyChargingStation = () => {
  const [stations, setStations] = useState([]);

  const loadStations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/verify-station");

      const sorted = (res.data.data || []).sort((a, b) =>
        (a.chargingstationName || "").localeCompare(
          b.chargingstationName || ""
        )
      );

      setStations(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadStations();
  }, []);

  const acceptStation = async (id) => {
    try {
      await axios.put(`http://localhost:5000/admin/verify-station/accept/${id}`);
      loadStations();
    } catch (err) {
      console.error(err);
    }
  };

  const rejectStation = async (id) => {
    try {
      await axios.put(`http://localhost:5000/admin/verify-station/reject/${id}`);
      loadStations();
    } catch (err) {
      console.error(err);
    }
  };

  const pending = stations.filter((s) => s.stationStatus === 0);
  const accepted = stations.filter((s) => s.stationStatus === 1);
  const rejected = stations.filter((s) => s.stationStatus === 2);

  const renderTable = (data, type) => {
    return (
      <div className={style.tableWrapper}>
        <table className={style.stationTable}>
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Owner</th>
              <th>District</th>
              <th>Place</th>
              {type === "pending" && <th>Proof</th>}
              {type === "pending" && <th>Action</th>}
              {type !== "pending" && <th>Status</th>}
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td className={style.stationName}>{item.chargingstationName}</td>
                  <td>{item.chargingstationEmail}</td>
                  <td>{item.chargingstationContact}</td>
                  <td>{item.chargingstationOwner}</td>
                  <td>{item.districtName}</td>
                  <td>{item.placeName}</td>

                  {type === "pending" && (
                    <>
                      <td>
                        <a
                          href={`http://localhost:5000${item.chargingstationProof}`}
                          target="_blank"
                          rel="noreferrer"
                          className={style.proofLink}
                        >
                          View Proof
                        </a>
                      </td>

                      <td>
                        <div className={style.tableActions}>
                          <button
                            className={style.acceptBtn}
                            onClick={() => acceptStation(item._id)}
                          >
                            Accept
                          </button>

                          <button
                            className={style.rejectBtn}
                            onClick={() => rejectStation(item._id)}
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </>
                  )}

                  {type !== "pending" && (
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
                <td
                  colSpan={type === "pending" ? 9 : 8}
                  className={style.emptyState}
                >
                  No stations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Admin</span>
          <h2 className={style.title}>Verify Charging Stations</h2>
          <p className={style.subtitle}>
            Review newly registered charging stations and manage their approval
            status from the admin dashboard.
          </p>
        </div>

        <div className={style.statsGrid}>
          <div className={style.statCard}>
            <h4>Pending</h4>
            <span>{pending.length}</span>
          </div>

          <div className={style.statCard}>
            <h4>Accepted</h4>
            <span>{accepted.length}</span>
          </div>

          <div className={style.statCard}>
            <h4>Rejected</h4>
            <span>{rejected.length}</span>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Pending Stations</h3>
            <span className={style.countBadge}>{pending.length} Stations</span>
          </div>
          {renderTable(pending, "pending")}
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Accepted Stations</h3>
            <span className={style.countBadge}>{accepted.length} Stations</span>
          </div>
          {renderTable(accepted, "accepted")}
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Rejected Stations</h3>
            <span className={style.countBadge}>{rejected.length} Stations</span>
          </div>
          {renderTable(rejected, "rejected")}
        </div>
      </div>
    </div>
  );
};

export default VerifyChargingStation;