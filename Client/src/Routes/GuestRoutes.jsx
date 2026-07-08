import React from 'react'
import { Route, Routes } from 'react-router'
import Login from '../Guest/Pages/Login/Login'

import StationRegistration from '../Guest/Pages/ChargingStation/StationRegistration'

import UserRegistration from '../Guest/Pages/UserRegistration/UserRegistration'
import ShopRegistration from '../Guest/Pages/ShopRegistration/ShopRegistration'
import Dashboard from '../Guest/Pages/Dashboard/Dashboard'

const GuestRoutes = () => {
    return (
        <div>
            <Routes>

                <Route path='login' element={<Login />}></Route>
                <Route path='userregistration' element={<UserRegistration />}></Route>
                <Route path='stationregistration' element={<StationRegistration />}></Route>
                <Route path='shopregistration' element={<ShopRegistration />}></Route>
                <Route path='' element={<Dashboard />}></Route>


            </Routes>
        </div>
    )
}

export default GuestRoutes