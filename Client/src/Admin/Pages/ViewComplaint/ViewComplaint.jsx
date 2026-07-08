import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./ViewComplaint.module.css";

const ViewComplaint = () => {
  const [complaints, setComplaints] = useState([]);
  const [replyInputs, setReplyInputs] = useState({});
  const [loading, setLoading] = useState(true);

  const loadComplaints = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/admin/complaints");
      setComplaints(res.data.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const updateReply = async (id) => {
    try {
      const reply = replyInputs[id] ?? "";

      if (!reply.trim()) {
        alert("Enter reply");
        return;
      }

      await axios.put(`http://localhost:5000/admin/complaints/reply/${id}`, {
        complaintReply: reply,
      });

      alert("Reply updated successfully");
      loadComplaints();
    } catch (err) {
      console.error(err);
      alert("Failed to update reply");
    }
  };

  const handleReplyChange = (id, value) => {
    setReplyInputs((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading complaints...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Admin</span>
          <h2 className={style.title}>Complaint Management</h2>
          <p className={style.subtitle}>
            Review user complaints, write responses, and manage support replies
            from the admin dashboard.
          </p>
        </div>

        <div className={style.summaryCard}>
          <div className={style.summaryItem}>
            <h4>Total Complaints</h4>
            <span>{complaints.length}</span>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>All Complaints</h3>
            <span className={style.countBadge}>
              {complaints.length} Complaints
            </span>
          </div>

          <div className={style.tableWrapper}>
            <table className={style.complaintTable}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>User</th>
                  <th>Email</th>
                  <th>Title</th>
                  <th>Content</th>
                  <th>Reply</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {complaints.length > 0 ? (
                  complaints.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td className={style.userName}>
                        {item.userName || "Unknown User"}
                      </td>
                      <td>{item.userEmail || "-"}</td>
                      <td className={style.complaintTitle}>
                        {item.complaintTitle}
                      </td>
                      <td className={style.complaintContent}>
                        {item.complaintContent}
                      </td>
                      <td>
                        <textarea
                          rows="4"
                          className={style.replyInput}
                          value={
                            replyInputs[item._id] !== undefined
                              ? replyInputs[item._id]
                              : item.complaintReply || ""
                          }
                          onChange={(e) =>
                            handleReplyChange(item._id, e.target.value)
                          }
                          placeholder="Enter reply"
                        />
                      </td>
                      <td>
                        <button
                          onClick={() => updateReply(item._id)}
                          className={style.replyBtn}
                        >
                          Update Reply
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className={style.emptyState}>
                      No complaints found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewComplaint;