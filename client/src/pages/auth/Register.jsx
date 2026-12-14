import { Link } from 'react-router-dom'
import React from 'react'

export default function Register() {
    const [errorMsg, setErrorMsg] = React.useState('')

    async function regUser(formData) {
        const user = Object.fromEntries(formData)
        try {
            const res = await fetch('/api/auth/register', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: user.name,
                    email: user.email,
                    password: user.password
                })
            })
            const data = await res.json()
            if (!res.ok) {
                setErrorMsg(data.error)
            } else {
                setErrorMsg(data.message)
                setTimeout(() => window.location.href = '/', 2000)
            }
        } catch (err) {
            console.log(err)
            setErrorMsg("Network error occured!")
        }

    }

    return (
        <div className="reg-div">
            <h2>Register an account!</h2>
            <form action={regUser} id="reg-form">
                <input type="text" id="name" name="name" placeholder="Name" required pattern='/^[a-zA-Z0-9]{1,20}$/' />
                <input type="text" id="email" name="email" placeholder="Email" required />
                <input type="password" id="password" name="password" placeholder="Password" required pattern='/^[a-zA-Z0-9]{1,20}$/' />
                <button type="submit" id="submit-btn">Register</button>
            </form>
            <p>Already have an account? <Link style={{ color: '#FF8C38', cursor: "pointer" }} to='/login'>Login in here</Link></p>
            <p>{errorMsg}</p>
        </div>
    )
}