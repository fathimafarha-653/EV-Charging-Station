import React from 'react';
import { NavLink } from 'react-router-dom';
import style from './Navbar.module.css';
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = () => {


  const handleLogout = () => {
    sessionStorage.clear();
    window.location.href = "/login";
  };

  const navItems = [
    { path: '/partsshop/', label: 'Dashboard' },
    { path: '/partsshop/parts', label: 'Add Parts' },
    { path: '/partsshop/viewbookings', label: 'Parts Bookings' },
    { path: '/partsshop/myprofile', label: 'My Profile' },
    { path: '/partsshop/editprofile', label: 'Edit Profile' },
    { path: '/partsshop/changepassword', label: 'Change Password' },
  ];

  return (
    <nav className={style.navbar}>
      <div className={style.brand}>
        <div className={style.logoIcon}>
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
        </div>

        <div className={style.brandText}>
          <span className={style.brandTitle}>PLUG-ON Shop</span>
          <span className={style.brandSub}>Parts Shop Panel</span>
        </div>
      </div>

      <div className={style.navLinks}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? `${style.navLink} ${style.active}` : style.navLink
            }
          >
            {item.label}
          </NavLink>
        ))}


        <div className={style.right}>
          <button className={style.logoutBtn} onClick={handleLogout}>
            <LogoutIcon />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;