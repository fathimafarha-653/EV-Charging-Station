import React from 'react'
import { Route, Routes } from 'react-router'
import MyProfile from '../User/Pages/MyProfile/MyProfile'
import EditProfile from '../User/Pages/EditProfile/EditProfile'
import Changepassword from '../User/Pages/ChangePassword/Changepassword'
import ViewSlot from '../User/Pages/ViewSlot/ViewSlot'
import ViewChargingStation from '../User/Pages/ViewChargingstation/ViewChargingstation'
import Payment from '../User/Pages/Payment/Payment'
import Mybookings from '../User/Pages/MyBookings/Mybookings'
import ViewParts from '../User/Pages/ViewParts/ViewParts'
import SearchParts from '../User/Pages/SearchParts/SearchParts'
import SearchShops from '../User/Pages/SearchShops/SearchShops'
import ViewShop from '../User/Pages/ViewShop/ViewShop'
import MyPartsCart from '../User/Pages/MyPartsCart/MyPartsCart'
import PartsPayment from '../User/Pages/PartsPayment/PartsPayment'
import MyPartsBookings from '../User/Pages/MyPartsBookings/MyPartsBookings'
import Dashboard from '../User/Pages/Dashboard/Dashboard'
import Complaint from '../User/Pages/Complaint/Complaint'

const UserRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path='' element={<Dashboard />} />
                <Route path='MyProfile' element={<MyProfile />} />
                <Route path='EditProfile' element={<EditProfile />} />
                <Route path='ChangePassword' element={<Changepassword />} />
                <Route path='ViewChargingstation' element={<ViewChargingStation />} />
                <Route path='Mybookings' element={<Mybookings />} />
                <Route path='Payment/:id' element={<Payment />} />
                <Route path='ViewSlot/:id' element={<ViewSlot />} />
                <Route path='Viewparts/:id' element={<ViewParts />} />
                <Route path='ViewShop' element={<ViewShop />} />
                <Route path='SearchParts' element={<SearchParts />} />
                <Route path='SearchShops' element={<SearchShops />} />
                <Route path="viewparts/:id" element={<ViewParts />} />
                <Route path="mypartscart" element={<MyPartsCart />} />
                <Route path="partspayment/:bookingId" element={<PartsPayment />} />
                <Route path="mypartsbookings" element={<MyPartsBookings />} />
                <Route path="Complaint" element={<Complaint />} />


            </Routes>

        </div>
    )
}

export default UserRoutes