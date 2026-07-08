import React from 'react'
import { Route, Routes } from 'react-router'
import MyProfile from '../ChargingStation/Pages/MyProfile/MyProfile'
import ChangePassword from '../ChargingStation/Pages/ChangePassword/ChangePassword'
import AddSlot from '../ChargingStation/Pages/AddSlot/AddSlot'
import ViewBooking from '../ChargingStation/Pages/ViewBooking/ViewBooking'
import EditProfile from '../ChargingStation/Pages/EditProfile/EditProfile'

const ChargingStationRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path='MyProfile' element={<MyProfile />} />
        <Route path='editprofile' element={<EditProfile />} />
        <Route path='changepassword' element={<ChangePassword />} />
        <Route path='addslot' element={<AddSlot />} />
        <Route path='viewbooking' element={<ViewBooking />} />


      </Routes>
    </div>
  )
}

export default ChargingStationRoutes