import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./Myprofile.module.css";

const MyProfile = () => {

  const [profile, setProfile] = useState(null);

  useEffect(() => {

    const uid = sessionStorage.getItem("uid");

    if (!uid) return;

    axios
      .get(`http://localhost:5000/user/${uid}`)
      .then((res) => {
        setProfile(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  if (!profile) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading profile...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>

      <div className={style.wrapper}>

        <div className={style.header}>
          <span className={style.badge}>VoltDrive User</span>
          <h2 className={style.title}>My Profile</h2>
          <p className={style.subtitle}>
            View your personal information and account details.
          </p>
        </div>

        <div className={style.profileCard}>

          <div className={style.photoSection}>

            {profile.userPhoto ? (

              <img
                src={`http://localhost:5000${profile.userPhoto}`}
                alt="user"
                className={style.profilePhoto}
              />

            ) : (

              <div className={style.noPhoto}>No Photo</div>

            )}

            <h3 className={style.userName}>{profile.userName}</h3>

          </div>

          <div className={style.detailsSection}>

            <div className={style.detailItem}>
              <span>Email</span>
              <p>{profile.userEmail}</p>
            </div>

            <div className={style.detailItem}>
              <span>District</span>
              <p>{profile.districtName}</p>
            </div>

            <div className={style.detailItem}>
              <span>Place</span>
              <p>{profile.placeName}</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default MyProfile;