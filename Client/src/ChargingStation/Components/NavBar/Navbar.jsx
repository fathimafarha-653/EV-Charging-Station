import React from 'react'
import { NavLink } from 'react-router-dom'
import style from './Navbar.module.css'
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = () => {

    const links = [
        { path: '/ChargingStation/MyProfile', label: 'My Profile' },
        { path: '/ChargingStation/EditProfile', label: 'Edit Profile' },
        { path: '/ChargingStation/ChangePassword', label: 'Change Password' },
        { path: '/ChargingStation/AddSlot', label: 'Add Slot' },
        { path: '/ChargingStation/ViewBooking', label: 'View Booking' },
    ]

    const handleLogout = () => {
        sessionStorage.removeItem('uid');
        sessionStorage.removeItem('userName');
        navigate('/login');
    };

    return (
        <nav className={style.navbar}>

            <div className={style.brand}>
                <div className={style.logo}>
                    ⚡
                </div>
                <span className={style.title}>PLUG-ON Station</span>
            </div>

            <div className={style.links}>
                {links.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? `${style.link} ${style.active}` : style.link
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
    )
}

export default Navbar