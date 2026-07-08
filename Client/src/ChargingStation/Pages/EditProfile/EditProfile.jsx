import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import style from './EditProfile.module.css';

const EditProfile = () => {
  const navigate = useNavigate();
  const cid = sessionStorage.getItem('cid');

  const [stationName, setStationName] = useState('');
  const [email, setEmail] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!cid) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:5000/chargingstation/${cid}`)
      .then((res) => {
        const u = res.data.data;
        setStationName(u.chargingstationName || '');
        setEmail(u.chargingstationEmail || '');
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [cid]);

  const handleSave = async () => {
    let newErrors = {};

    if (!stationName.trim()) {
      newErrors.stationName = 'Enter station name';
    }

    if (!email.trim()) {
      newErrors.email = 'Enter email address';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      setSaving(true);

      await axios.put(`http://localhost:5000/chargingstation/${cid}`, {
        stationName,
        email,
      });

      alert('Profile updated successfully');
      navigate('/ChargingStation/MyProfile');
    } catch (err) {
      console.error(err);
      alert('Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading profile...</div>
        </div>
      </div>
    );
  }

  if (!cid) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.emptyCard}>
            <h3>No station session found</h3>
            <p>Please log in again to edit your profile.</p>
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
          <h2 className={style.title}>Edit Profile</h2>
          <p className={style.subtitle}>
            Update your charging station information and keep your profile details accurate.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>Station Information</h3>

          <div className={style.field}>
            <label>Station Name</label>
            <input
              className={`${style.input} ${errors.stationName ? style.inputError : ''}`}
              placeholder="Enter station name"
              value={stationName}
              onChange={(e) => {
                setStationName(e.target.value);
                setErrors({ ...errors, stationName: '' });
              }}
            />
            {errors.stationName && (
              <span className={style.error}>{errors.stationName}</span>
            )}
          </div>

          <div className={style.field}>
            <label>Email Address</label>
            <input
              type="email"
              className={`${style.input} ${errors.email ? style.inputError : ''}`}
              placeholder="Enter email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: '' });
              }}
            />
            {errors.email && <span className={style.error}>{errors.email}</span>}
          </div>

          <div className={style.actions}>
            <button
              type="button"
              className={style.secondaryBtn}
              onClick={() => navigate('/ChargingStation/MyProfile')}
            >
              Back
            </button>

            <button
              type="button"
              className={style.primaryBtn}
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;