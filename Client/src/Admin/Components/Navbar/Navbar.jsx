import React from 'react'
import { NavLink } from 'react-router-dom'
import style from './Navbar.module.css'
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = () => {

  const handleLogout = () => {
    sessionStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className={style.navbar}>

      <div className={style.left}>
        <HomeIcon className={style.icon}/>
        <NavLink to='/admin/adminhome' className={style.link}>
          Admin Home
        </NavLink>
      </div>

      <div className={style.right}>
        <button className={style.logoutBtn} onClick={handleLogout}>
          <LogoutIcon />
          Logout
        </button>
      </div>

    </div>
  )
}

export default Navbar