import axios from 'axios'
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const PartsPayment = () => {
    const { bookingId } = useParams()
    const navigate = useNavigate()

    const handlePayment = async () => {
        try {
            await axios.post(`http://localhost:5000/parts/cart/payment/${bookingId}`)
            alert("Payment successful")
            navigate("/user/mypartscart")
        } catch (err) {
            console.log(err)
            alert("Payment failed")
        }
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>Payment Page</h2>
            <button onClick={handlePayment}>Pay Now</button>
        </div>
    )
}

export default PartsPayment