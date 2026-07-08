import React, { useState } from 'react';
import axios from 'axios';
import style from './ChangePassword.module.css';

const ChangePassword = () => {
  const uid = sessionStorage.getItem('uid');

  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confPwd, setConfPwd] = useState('');

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConf, setShowConf] = useState(false);

  const [errors, setErrors] = useState({});

  const handleChange = async () => {
    let newErrors = {};

    if (!oldPwd.trim()) {
      newErrors.oldPwd = 'Enter old password';
    }

    if (!newPwd.trim()) {
      newErrors.newPwd = 'Enter new password';
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(newPwd)) {
      newErrors.newPwd = 'Password must contain capital, small letter and number';
    }

    if (!confPwd.trim()) {
      newErrors.confPwd = 'Confirm your new password';
    } else if (newPwd !== confPwd) {
      newErrors.confPwd = 'New passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      const res = await axios.put(`http://localhost:5000/userPassword/${uid}`, {
        oldPassword: oldPwd,
        newPassword: newPwd,
      });

      alert(res.data.message);
      setOldPwd('');
      setNewPwd('');
      setConfPwd('');
      setErrors({});
    } catch (err) {
      console.error(err);
      alert('Update failed');
    }
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Security Settings</span>
          <h2 className={style.title}>Change Password</h2>
          <p className={style.subtitle}>
            Update your account password to keep your Plug-On account secure.
          </p>
        </div>

        <div className={style.formCard}>
          <div className={style.field}>
            <label>Old Password</label>
            <div className={style.passwordBox}>
              <input
                type={showOld ? 'text' : 'password'}
                className={`${style.input} ${errors.oldPwd ? style.inputError : ''}`}
                placeholder="Enter old password"
                value={oldPwd}
                onChange={(e) => {
                  setOldPwd(e.target.value);
                  setErrors({ ...errors, oldPwd: '' });
                }}
              />
              <button
                type="button"
                className={style.showBtn}
                onClick={() => setShowOld(!showOld)}
              >
                {showOld ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.oldPwd && <span className={style.error}>{errors.oldPwd}</span>}
          </div>

          <div className={style.field}>
            <label>New Password</label>
            <div className={style.passwordBox}>
              <input
                type={showNew ? 'text' : 'password'}
                className={`${style.input} ${errors.newPwd ? style.inputError : ''}`}
                placeholder="Enter new password"
                value={newPwd}
                onChange={(e) => {
                  setNewPwd(e.target.value);
                  setErrors({ ...errors, newPwd: '' });
                }}
              />
              <button
                type="button"
                className={style.showBtn}
                onClick={() => setShowNew(!showNew)}
              >
                {showNew ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.newPwd && <span className={style.error}>{errors.newPwd}</span>}
          </div>

          <div className={style.field}>
            <label>Confirm Password</label>
            <div className={style.passwordBox}>
              <input
                type={showConf ? 'text' : 'password'}
                className={`${style.input} ${errors.confPwd ? style.inputError : ''}`}
                placeholder="Confirm new password"
                value={confPwd}
                onChange={(e) => {
                  setConfPwd(e.target.value);
                  setErrors({ ...errors, confPwd: '' });
                }}
              />
              <button
                type="button"
                className={style.showBtn}
                onClick={() => setShowConf(!showConf)}
              >
                {showConf ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.confPwd && <span className={style.error}>{errors.confPwd}</span>}
          </div>

          <button type="button" className={style.primaryBtn} onClick={handleChange}>
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;