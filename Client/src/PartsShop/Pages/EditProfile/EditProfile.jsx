import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import style from './EditProfile.module.css';

const EditProfile = () => {
  const navigate = useNavigate();
  const sid = sessionStorage.getItem('sid');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!sid) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:5000/partsshop/${sid}`)
      .then((res) => {
        const u = res.data.data;
        setName(u.shopName || '');
        setEmail(u.shopEmail || '');
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [sid]);

  const handleSave = async () => {
    let newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Enter shop name';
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

      await axios.put(`http://localhost:5000/partsshop/${sid}`, {
        name,
        email,
      });

      alert('Profile updated successfully');
      navigate('/partsshop/myprofile');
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

  if (!sid) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.emptyCard}>
            <h3>No shop session found</h3>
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
          <span className={style.badge}>Plug-On Shop Panel</span>
          <h2 className={style.title}>Edit Profile</h2>
          <p className={style.subtitle}>
            Update your shop account information and keep your profile details accurate.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>Profile Information</h3>

          <div className={style.field}>
            <label>Shop Name</label>
            <input
              className={`${style.input} ${errors.name ? style.inputError : ''}`}
              placeholder="Enter shop name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors({ ...errors, name: '' });
              }}
            />
            {errors.name && <span className={style.error}>{errors.name}</span>}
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
              onClick={() => navigate('/partsshop/myprofile')}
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