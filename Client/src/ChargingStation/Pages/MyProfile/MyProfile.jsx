import React, { useEffect, useState } from 'react';
import style from './MyProfile.module.css';
import axios from 'axios';

const MyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cid = sessionStorage.getItem('cid');
    if (!cid) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:5000/chargingstation/${cid}`)
      .then((res) => {
        setProfile(res.data.data);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading profile...</div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.emptyCard}>
            <h3>Profile not found</h3>
            <p>Unable to load charging station profile details.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Station Panel</span>
          <h2 className={style.title}>My Profile</h2>
          <p className={style.subtitle}>
            View your charging station account information and station details.
          </p>
        </div>

        <div className={style.profileCard}>
          <div className={style.topSection}>
            <div className={style.avatarBox}>
              {profile.chargingstationPhoto ? (
                <img
                  src={`http://localhost:5000${profile.chargingstationPhoto}`}
                  alt="charging station"
                  className={style.avatar}
                />
              ) : (
                <div className={style.avatarPlaceholder}>
                  {profile.chargingstationName?.charAt(0)?.toUpperCase() || 'C'}
                </div>
              )}
            </div>

            <div className={style.stationInfo}>
              <h3 className={style.stationName}>
                {profile.chargingstationName || 'Charging Station'}
              </h3>
              <p className={style.stationEmail}>
                {profile.chargingstationEmail || 'No email available'}
              </p>
              <span className={style.statusTag}>Active Station Account</span>
            </div>
          </div>

          <div className={style.infoGrid}>
            <div className={style.infoCard}>
              <span className={style.label}>Station Name</span>
              <span className={style.value}>{profile.chargingstationName || 'N/A'}</span>
            </div>

            <div className={style.infoCard}>
              <span className={style.label}>Email Address</span>
              <span className={style.value}>{profile.chargingstationEmail || 'N/A'}</span>
            </div>

            <div className={style.infoCard}>
              <span className={style.label}>District</span>
              <span className={style.value}>{profile.districtName || 'N/A'}</span>
            </div>

            <div className={style.infoCard}>
              <span className={style.label}>Place</span>
              <span className={style.value}>{profile.placeName || 'N/A'}</span>
            </div>

            <div className={style.infoCard}>
              <span className={style.label}>Address</span>
              <span className={style.value}>{profile.chargingstationAddress || 'N/A'}</span>
            </div>

            <div className={style.infoCard}>
              <span className={style.label}>Contact</span>
              <span className={style.value}>{profile.chargingstationContact || 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;