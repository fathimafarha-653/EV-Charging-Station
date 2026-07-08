import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import style from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={style.navbar}>
      <Link to="/" className={style.logo}>
        <span className={style.logoIcon}>
          <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M9 2L14 5.5V9C14 12 11.5 14.5 9 16C6.5 14.5 4 12 4 9V5.5L9 2Z"
              stroke="white"
              strokeWidth="1.4"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M7 9.5L8.5 11L11 7.5"
              stroke="#4ade80"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className={style.logoText}>PLUG-ON</span>
      </Link>

      <div className={style.navLinks}>
        <NavLink to="/" className={({ isActive }) => isActive ? `${style.navLink} ${style.active}` : style.navLink}>
          Home
        </NavLink>
        <NavLink to="/stationregistration" className={({ isActive }) => isActive ? `${style.navLink} ${style.active}` : style.navLink}>
          Charging Station
        </NavLink>
        <NavLink to="/shopregistration" className={({ isActive }) => isActive ? `${style.navLink} ${style.active}` : style.navLink}>
          Spare Parts Shop
        </NavLink>
        <NavLink to="/userregistration" className={({ isActive }) => isActive ? `${style.navLink} ${style.active}` : style.navLink}>
          User Registration
        </NavLink>
      </div>

      <div className={style.navActions}>
        <Link to="/login" className={style.btnLogin}>Login</Link>
        <Link to="/userregistration" className={style.btnRegister}>Register</Link>
      </div>
    </nav>
  );
};

export default Navbar;