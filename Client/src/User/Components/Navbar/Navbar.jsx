import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import style from './Navbar.module.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const userName = sessionStorage.getItem('userName');

  const handleLogout = () => {
    sessionStorage.removeItem('uid');
    sessionStorage.removeItem('userName');
    navigate('/login');
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <nav className={style.navbar}>
      <Link to="/user/" className={style.logo}>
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
        <NavLink
          to="/user/"
          end
          className={({ isActive }) => (isActive ? `${style.navLink} ${style.active}` : style.navLink)}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/user/viewchargingstation"
          className={({ isActive }) => (isActive ? `${style.navLink} ${style.active}` : style.navLink)}
        >
          Charging Stations
        </NavLink>

        <NavLink
          to="/user/ViewShop"
          className={({ isActive }) => (isActive ? `${style.navLink} ${style.active}` : style.navLink)}
        >
          Search Shops
        </NavLink>



        <div className={style.dropdown} ref={dropdownRef}>
          <button
            type="button"
            className={style.dropdownBtn}
            onClick={() => setOpen(!open)}
          >
            My Account
            <span className={style.dropdownArrow}>{open ? '▲' : '▼'}</span>
          </button>

          {open && (
            <div className={style.dropdownMenu}>
              <NavLink
                to="/user/myprofile"
                className={({ isActive }) => (isActive ? `${style.dropdownItem} ${style.dropdownActive}` : style.dropdownItem)}
                onClick={() => setOpen(false)}
              >
                My Profile
              </NavLink>

              <NavLink
                to="/user/editprofile"
                className={({ isActive }) => (isActive ? `${style.dropdownItem} ${style.dropdownActive}` : style.dropdownItem)}
                onClick={() => setOpen(false)}
              >
                Edit Profile
              </NavLink>

              <NavLink
                to="/user/changepassword"
                className={({ isActive }) => (isActive ? `${style.dropdownItem} ${style.dropdownActive}` : style.dropdownItem)}
                onClick={() => setOpen(false)}
              >
                Change Password
              </NavLink>

              <NavLink
                to="/user/mybookings"
                className={({ isActive }) => (isActive ? `${style.dropdownItem} ${style.dropdownActive}` : style.dropdownItem)}
                onClick={() => setOpen(false)}
              >
                My Bookings
              </NavLink>

              <NavLink
                to="/user/mypartscart"
                className={({ isActive }) => (isActive ? `${style.dropdownItem} ${style.dropdownActive}` : style.dropdownItem)}
                onClick={() => setOpen(false)}
              >
                My Parts Cart
              </NavLink>

              <NavLink
                to="/user/mypartsbookings"
                className={({ isActive }) => (isActive ? `${style.dropdownItem} ${style.dropdownActive}` : style.dropdownItem)}
                onClick={() => setOpen(false)}
              >
                My Parts Bookings
              </NavLink>
              <NavLink
                to="/user/Complaint"
                className={({ isActive }) => (isActive ? `${style.dropdownItem} ${style.dropdownActive}` : style.dropdownItem)}
                onClick={() => setOpen(false)}
              >
                Add Complaint
              </NavLink>
            </div>
          )}
        </div>
      </div>

      <div className={style.navActions}>
        <span className={style.userBadge}>
          {userName || 'User'}
        </span>
        <button className={style.btnLogout} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;