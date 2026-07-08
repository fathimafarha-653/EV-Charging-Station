import React from 'react';
import { NavLink } from 'react-router-dom';
import style from './Sidebar.module.css';

const Sidebar = () => {
  const menu = [
    { path: '/admin/', label: 'Dashboard', icon: '📊' },
    { path: '/admin/adminregistration', label: 'Admin Registration', icon: '' },
    { path: '/admin/district', label: 'District', icon: '📍' },
    { path: '/admin/place', label: 'Place', icon: '📌' },
    { path: '/admin/category', label: 'Category', icon: '📦' },
    { path: '/admin/chargertype', label: 'Charger Type', icon: '⚡' },
    { path: '/admin/verifypartshop', label: 'Verify Part Shop', icon: '🏪' },
    { path: '/admin/verifychargingstation', label: 'Verify Station', icon: '🔌' },
    { path: '/admin/viewcomplaint', label: 'View Complaint', icon: '📝' },
    { path: '/admin/Userlist', label: 'View User', icon: '📝' },
  ];

  return (
    <div className={style.sidebar}>
      <div className={style.brand}>
        <div className={style.logo}>⚡</div>
        <h2>Plug-On</h2>
        <span>Admin Panel</span>
      </div>

      <div className={style.menu}>
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? `${style.link} ${style.active}` : style.link
            }
          >
            <span className={style.icon}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;