import React from 'react'
import UserRoutes from '../../../Routes/UserRoutes'
import style from './UserHome.module.css'
import Navbar from '../../Components/Navbar/Navbar'

const UserHome = () => {
    return (

        <div className={style.container}>
            <div><Navbar /></div>
            <div>
                <UserRoutes />
            </div>
        </div>
    )
}

export default UserHome