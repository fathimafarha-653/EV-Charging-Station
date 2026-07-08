import React from 'react'
import { Route, Routes, UNSAFE_createClientRoutesWithHMRRevalidationOptOut } from 'react-router'


import GuestHome from '../Guest/Pages/GuestHome/GuestHome'
import AdminHome from '../Admin/Pages/AdminHome/AdminHome'
import UserHome from '../User/Pages/UserHome/UserHome'
import BasicsRoutes from './BasicsRoutes'
import ChargingStationHome from '../ChargingStation/ChargingStationHome/ChargingStationHome'
import ShopHome from '../PartsShop/Pages/ShopHome/ShopHome'

const MainRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path='admin/*' element={<AdminHome />}></Route>
                <Route path='/*' element={<GuestHome />}></Route>
                <Route path='User/*' element={<UserHome />}></Route>
                <Route path='basics/*' element={<BasicsRoutes />}></Route>
                <Route path='chargingstation/*' element={<ChargingStationHome />}></Route>
                <Route path='partsshop/*' element={<ShopHome />}></Route>
            </Routes>
        </div>

    )
}

export default MainRoutes