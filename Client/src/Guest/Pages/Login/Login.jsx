import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import style from './Login.module.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleLogin = async () => {
    let newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Enter your email';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!password.trim()) {
      newErrors.password = 'Enter your password';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      const res = await axios.post('http://localhost:5000/login', { email, password });

      const { role, id, name, message } = res.data;
      alert(message);

      if (role === 'admin') {
        sessionStorage.setItem('aid', id);
        sessionStorage.setItem('adminName', name);
        navigate('/admin/');
      } else if (role === 'user') {
        sessionStorage.setItem('uid', id);
        sessionStorage.setItem('userName', name);
        navigate('/user/');
      } else if (role === 'chargingstation') {
        sessionStorage.setItem('cid', id);
        sessionStorage.setItem('chargingstationName', name);
        navigate('/chargingstation/');
      } else if (role === 'partsshop') {
        sessionStorage.setItem('sid', id);
        sessionStorage.setItem('shopName', name);
        navigate('/partsshop/');
      } else {
        alert('Invalid role received');
      }
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.leftPanel}>
          <span className={style.badge}>Welcome Back</span>
          <h1 className={style.title}>Login to PLUG-ON</h1>
          <p className={style.subtitle}>
            Access your EV account, manage bookings, charging stations, and spare parts services in one place.
          </p>

          <div className={style.featureList}>
            <div className={style.featureCard}>
              <span>⚡</span>
              <p>Manage charging services</p>
            </div>
            <div className={style.featureCard}>
              <span>🔋</span>
              <p>Explore EV spare parts shops</p>
            </div>
            <div className={style.featureCard}>
              <span>📍</span>
              <p>Track stations and locations</p>
            </div>
          </div>
        </div>

        <div className={style.formCard}>
          <div className={style.formHeader}>
            <h2>Sign In</h2>
            <p>Enter your credentials to continue</p>
          </div>

          <div className={style.field}>
            <label>Email Address</label>
            <input
              className={`${style.input} ${errors.email ? style.inputError : ''}`}
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: '' });
              }}
            />
            {errors.email && <span className={style.error}>{errors.email}</span>}
          </div>

          <div className={style.field}>
            <label>Password</label>
            <div className={style.passwordBox}>
              <input
                className={`${style.input} ${errors.password ? style.inputError : ''}`}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors({ ...errors, password: '' });
                }}
              />
              <button
                type="button"
                className={style.showBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <span className={style.error}>{errors.password}</span>}
          </div>

          <button type="button" className={style.primaryBtn} onClick={handleLogin}>
            Login
          </button>

          <p className={style.footerText}>
            Don’t have an account? <Link to="/userregistration">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;