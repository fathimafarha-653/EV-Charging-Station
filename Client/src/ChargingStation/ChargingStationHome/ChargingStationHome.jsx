import React from 'react'

import style from './ChargingStationHome.module.css'

import Navbar from '../Components/NavBar/Navbar'
import ChargingStationRoutes from '../../Routes/ChargingStationRoutes'


const ChargingStationHome = () => {
    return (

        <div className={style.container}>
            <div><Navbar /></div>
            <div>
                <ChargingStationRoutes />
            </div>
        </div>
    )
}

export default ChargingStationHome