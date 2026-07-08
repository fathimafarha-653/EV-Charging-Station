import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import style from './ViewParts.module.css'

const ViewParts = () => {
    const [parts, setParts] = useState([])
    const { id } = useParams()

    useEffect(() => {
        loadParts()
    }, [id])

    const loadParts = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/partsUser/${id}`)
            setParts(res.data.partsData || [])
        } catch (err) {
            console.log(err)
        }
    }

    const handleAddCart = async (partsId) => {
        try {
            const userId = sessionStorage.getItem("uid")

            await axios.post(`http://localhost:5000/parts/cart/add/${partsId}`, {
                userId
            })

            alert("Added to cart")
        } catch (err) {
            console.log(err)
            alert(err.response?.data?.message || "Failed to add cart")
        }
    }

    return (
        <div className={style.container}>
            <h2>EV Parts</h2>

            <div className={style.grid}>
                {parts.map((p) => (
                    <div key={p._id} className={style.card}>
                        {p.partsPhoto && (
                            <img
                                src={`http://localhost:5000${p.partsPhoto}`}
                                alt="part"
                            />
                        )}

                        <h3>{p.partsName}</h3>
                        <p>{p.partsDetails}</p>
                        <p className={style.price}>₹{p.partsPrice}</p>
                        <p>Available Stock: {p.availableStock}</p>

                        {p.availableStock <= 0 ? (
                            <button disabled>Out Of Stock</button>
                        ) : (
                            <button onClick={() => handleAddCart(p._id)}>
                                Add To Cart
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ViewParts