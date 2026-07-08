import React, { useEffect, useState } from 'react';
import style from './Myprofile.module.css';
import axios from 'axios';

const MyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sid = sessionStorage.getItem('sid');
    if (!sid) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:5000/partsshop/${sid}`)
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
            <p>Unable to load shop profile details.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Shop Panel</span>
          <h2 className={style.title}>My Profile</h2>
          <p className={style.subtitle}>
            View your parts shop account information and business details.
          </p>
        </div>

        <div className={style.profileCard}>
          <div className={style.topSection}>
            <div className={style.avatarBox}>
              {/* {profile.shopProof ? (
                <img
                  src={`http://localhost:5000${profile.shopProof}`}
                  alt="Shop Proof"
                  className={style.avatar}
                />
              ) : (
                <div className={style.avatarPlaceholder}>
                  {profile.shopName?.charAt(0)?.toUpperCase() || 'S'}
                </div>
              )} */}
            </div>

            <div className={style.shopInfo}>
              <h3 className={style.shopName}>{profile.shopName}</h3>
              <p className={style.shopEmail}>{profile.shopEmail}</p>
              <span className={style.statusTag}>Active Shop Account</span>
            </div>
          </div>

          <div className={style.infoGrid}>
            <div className={style.infoCard}>
              <span className={style.label}>Shop Name</span>
              <span className={style.value}>{profile.shopName || 'N/A'}</span>
            </div>

            <div className={style.infoCard}>
              <span className={style.label}>Email Address</span>
              <span className={style.value}>{profile.shopEmail || 'N/A'}</span>
            </div>

            <div className={style.infoCard}>
              <span className={style.label}>Contact Number</span>
              <span className={style.value}>{profile.shopContact || 'N/A'}</span>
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
              <span className={style.value}>{profile.shopAddress || 'N/A'}</span>
            </div>
          </div>

          {/* {profile.shopProof && (
            <div className={style.proofSection}>
              <h4 className={style.sectionTitle}>Shop Proof</h4>
              <img
                src={`http://localhost:5000${profile.shopProof}`}
                alt="Shop Proof"
                className={style.proofImage}
              />
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;