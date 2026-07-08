import React from 'react'
import PartsShopRoutes from '../../../Routes/PartsShopRoutes'
import Navbar from '../../Components/Navbar/Navbar'
import style from './ShopHome.module.css'

const ShopHome = () => {
    return (
        <div>



            <div><Navbar /></div>
            <div className={style.router}><PartsShopRoutes /></div>

        </div>
    )
}

export default ShopHome