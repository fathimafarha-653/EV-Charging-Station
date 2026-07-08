import React from 'react'
import { Route, Routes } from 'react-router'
import District from '../Admin/Pages/District/District'
import Category from '../Admin/Pages/Category/Category'

import Place from '../Admin/Pages/Place/Place'

import AdminDashboard from '../Admin/Pages/AdminDashboard/AdminDashboard'
import Chargertype from '../Admin/Pages/Chargertype/Chargertype'
import AdminRegistration from '../Admin/Pages/AdminRegistration/AdminRegistration'
import VerifyChargingStation from '../Admin/Pages/VerifyChargingStation/VerifyChargingStation'
import VerifyPartShop from '../Admin/Pages/VerifyPartShop/VerifyPartShop'
import ViewComplaint from '../Admin/Pages/ViewComplaint/ViewComplaint'
import Userlist from '../Admin/Pages/UserList/Userlist'

const AdminRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path='/' element={<AdminDashboard />}></Route>
                <Route path='category' element={<Category />}></Route>
                <Route path='district' element={<District />}></Route>
                <Route path='place' element={<Place />}></Route>

                <Route path='chargertype' element={<Chargertype />}></Route>
                <Route path='adminregistration' element={<AdminRegistration />}></Route>
                <Route path="verifyPartshop" element={<VerifyPartShop />} />
                <Route path="VerifyChargingStation" element={<VerifyChargingStation />} />
                <Route path="ViewComplaint" element={<ViewComplaint />} />
                <Route path="Userlist" element={<Userlist />} />



            </Routes>
        </div>
    )
}

export default AdminRoutes