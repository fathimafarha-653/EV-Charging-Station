import axios from "axios";
import React, { useState } from "react";
import style from "./AdminRegistration.module.css";

const AdminRegistration = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async () => {

        if (!name.trim()) {
            alert("Name required")
            return
        }

        if (!email.trim()) {
            alert("Email required")
            return
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailPattern.test(email)) {
            alert("Enter valid email")
            return
        }

        if (password.length < 6) {
            alert("Password must be 6 characters")
            return
        }

        axios.post("http://localhost:5000/admin", {
            name,
            email,
            password
        })
            .then(res => {
                alert(res.data.msg)
                setName("")
                setEmail("")
                setPassword("")
            })
            .catch(console.error)

    }

    return (

        <div className={style.page}>

            {/* Heading Outside Card */}
            <div className={style.header}>
                <h1>Admin Registration</h1>
                <p>Create an administrator account</p>
            </div>

            <div className={style.card}>

                <label>Name</label>
                <input
                    className={style.input}
                    placeholder="Enter admin name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Email Address</label>
                <input
                    className={style.input}
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Password</label>
                <input
                    type="password"
                    className={style.input}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className={style.button} onClick={handleSubmit}>
                    Register
                </button>

            </div>

        </div>
    );
};

export default AdminRegistration;