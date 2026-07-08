import React from 'react'

import { Route, Routes } from 'react-router'
import DashBoard from '../PartsShop/Pages/Dashboard/DashBoard'
import Parts from '../PartsShop/Pages/Parts/Parts'
import ChangePassword from '../PartsShop/Pages/ChangePassword/ChangePassword'
import MyProfile from '../PartsShop/Pages/MyProfile/MyProfile'
import EditProfile from '../PartsShop/Pages/EditProfile/EditProfile'
import AddStock from '../PartsShop/Pages/AddStock/AddStock'
import ViewPartsBookings from '../PartsShop/Pages/ViewPartsBookings/ViewPartsBookings'

const PartsShopRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path='' element={<DashBoard />} />
                <Route path='Parts' element={<Parts />} />
                <Route path='MyProfile' element={<MyProfile />} />
                <Route path='editprofile' element={<EditProfile />} />
                <Route path='changepassword' element={<ChangePassword />} />
                <Route path='addstock/:partId' element={<AddStock />} />
                <Route path="viewbookings" element={<ViewPartsBookings />} />


            </Routes>

        </div>
    )
}

export default PartsShopRoutes