import React from 'react'
import UsestateHook from '../Basics/Pages/UseState/UsestateHook'
import { Route, Routes } from 'react-router'
import UseeffectHook from '../Basics/Pages/UseeffectHook'

const BasicsRoutes = () => {
    return (
        <div>  <Routes>
            <Route path='usestate' element={<UsestateHook />}></Route>

            <Route path='useeffect' element={<UseeffectHook />}></Route>


        </Routes></div>
    )
}

export default BasicsRoutes