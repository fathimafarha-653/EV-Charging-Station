import React, { useState } from 'react';
import axios from 'axios';
import style from './ChangePassword.module.css';

const ChangePassword = () => {
  const cid = sessionStorage.getItem('cid');

  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confPwd, setConfPwd] = useState('');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = async () => {
    let newErrors = {};

    if (!oldPwd.trim()) {
      newErrors.oldPwd = 'Enter old password';
    }

    if (!newPwd.trim()) {
      newErrors.newPwd = 'Enter new password';
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(newPwd)) {
      newErrors.newPwd =
        'Password must contain capital, small letter, number and at least 6 characters';
    }

    if (!confPwd.trim()) {
      newErrors.confPwd = 'Confirm your new password';
    } else if (newPwd !== confPwd) {
      newErrors.confPwd = 'New passwords do not match';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      setSaving(true);

      const res = await axios.put(`http://localhost:5000/stationPassword/${cid}`, {
        oldPassword: oldPwd,
        newPassword: newPwd,
      });

      alert(res.data.message || 'Password changed successfully');
      setOldPwd('');
      setNewPwd('');
      setConfPwd('');
      setErrors({});
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (!cid) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.emptyCard}>
            <h3>No station session found</h3>
            <p>Please log in again to change your password.</p>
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
          <h2 className={style.title}>Change Password</h2>
          <p className={style.subtitle}>
            Update your charging station account password to keep your panel secure.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>Security Settings</h3>

          <div className={style.field}>
            <label>Old Password</label>
            <input
              type="password"
              className={`${style.input} ${errors.oldPwd ? style.inputError : ''}`}
              placeholder="Enter old password"
              value={oldPwd}
              onChange={(e) => {
                setOldPwd(e.target.value);
                setErrors({ ...errors, oldPwd: '' });
              }}
            />
            {errors.oldPwd && <span className={style.error}>{errors.oldPwd}</span>}
          </div>

          <div className={style.field}>
            <label>New Password</label>
            <input
              type="password"
              className={`${style.input} ${errors.newPwd ? style.inputError : ''}`}
              placeholder="Enter new password"
              value={newPwd}
              onChange={(e) => {
                setNewPwd(e.target.value);
                setErrors({ ...errors, newPwd: '' });
              }}
            />
            {errors.newPwd && <span className={style.error}>{errors.newPwd}</span>}
          </div>

          <div className={style.field}>
            <label>Confirm New Password</label>
            <input
              type="password"
              className={`${style.input} ${errors.confPwd ? style.inputError : ''}`}
              placeholder="Confirm new password"
              value={confPwd}
              onChange={(e) => {
                setConfPwd(e.target.value);
                setErrors({ ...errors, confPwd: '' });
              }}
            />
            {errors.confPwd && <span className={style.error}>{errors.confPwd}</span>}
          </div>

          <div className={style.actions}>
            <button
              type="button"
              className={style.primaryBtn}
              onClick={handleChange}
              disabled={saving}
            >
              {saving ? 'Updating...' : 'Change Password'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;