import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./Userlist.module.css";

const Userlist = () => {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {

      setLoading(true);

      const res = await axios.get("http://localhost:5000/admin/users");

      const sorted = (res.data.data || []).sort((a, b) =>
        (a.userName || "").localeCompare(b.userName || "")
      );

      setUsers(sorted);

    } catch (err) {

      console.log(err);
      alert("Failed to load users");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading users...</div>
        </div>
      </div>
    );
  }

  return (

    <div className={style.page}>

      <div className={style.wrapper}>

        <div className={style.header}>

          <span className={style.badge}>Plug-On Admin</span>

          <h2 className={style.title}>User Management</h2>

          <p className={style.subtitle}>
            View and manage registered users of the Plug-On platform.
          </p>

        </div>

        <div className={style.summaryCard}>

          <div className={style.summaryItem}>
            <h4>Total Users</h4>
            <span>{users.length}</span>
          </div>

        </div>

        <div className={style.tableCard}>

          <div className={style.tableHeader}>

            <h3 className={style.sectionTitle}>All Users</h3>

            <span className={style.countBadge}>
              {users.length} Users
            </span>

          </div>

          <div className={style.tableWrapper}>

            <table className={style.userTable}>

              <thead>

                <tr>
                  <th>Sl No</th>
                  <th>Photo</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>District</th>
                  <th>Place</th>
                  <th>Address</th>
                </tr>

              </thead>

              <tbody>

                {users.length > 0 ? (

                  users.map((item, index) => (

                    <tr key={item._id}>

                      <td>{index + 1}</td>

                      <td>

                        {item.userPhoto ? (

                          <img
                            src={`http://localhost:5000${item.userPhoto}`}
                            alt="user"
                            className={style.userPhoto}
                          />

                        ) : (

                          <span className={style.noPhoto}>No Photo</span>

                        )}

                      </td>

                      <td className={style.userName}>{item.userName}</td>

                      <td>{item.userEmail}</td>

                      <td>{item.userContact}</td>

                      <td>{item.districtName}</td>

                      <td>{item.placeName}</td>

                      <td className={style.address}>{item.userAddress}</td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td colSpan="8" className={style.emptyState}>
                      No users found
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

export default Userlist;