import React, { useEffect, useState } from 'react';
import axios from 'axios';
import style from './EditProfile.module.css';

const EditProfile = () => {
  const uid = sessionStorage.getItem('uid');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!uid) return;

    axios
      .get(`http://localhost:5000/user/${uid}`)
      .then((res) => {
        const u = res.data.data;
        setFullName(u.userName || '');
        setEmail(u.userEmail || '');
      })
      .catch((err) => {
        console.error(err);
        alert('Failed to load profile');
      });
  }, [uid]);

  const handleSave = async () => {
    let newErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Enter your name';
    } else if (!/^[A-Z]/.test(fullName.trim())) {
      newErrors.fullName = 'Name must start with a capital letter';
    }

    if (!email.trim()) {
      newErrors.email = 'Enter your email';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Enter valid email';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      await axios.put(`http://localhost:5000/user/${uid}`, { fullName, email });

      sessionStorage.setItem('userName', fullName);
      alert('Profile updated');
    } catch (err) {
      console.error(err);
      alert('Update failed');
    }
  };

  if (!uid) return null;

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Account Settings</span>
          <h2 className={style.title}>Edit Profile</h2>
          <p className={style.subtitle}>
            Update your personal information and keep your Plug-On profile up to date.
          </p>
        </div>

        <div className={style.formCard}>
          <div className={style.field}>
            <label>Full Name</label>
            <input
              className={`${style.input} ${errors.fullName ? style.inputError : ''}`}
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setErrors({ ...errors, fullName: '' });
              }}
            />
            {errors.fullName && <span className={style.error}>{errors.fullName}</span>}
          </div>

          <div className={style.field}>
            <label>Email Address</label>
            <input
              type="email"
              className={`${style.input} ${errors.email ? style.inputError : ''}`}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: '' });
              }}
            />
            {errors.email && <span className={style.error}>{errors.email}</span>}
          </div>

          <button type="button" className={style.primaryBtn} onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;