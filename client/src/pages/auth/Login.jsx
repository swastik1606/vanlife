import { Link, useNavigate, useOutletContext } from 'react-router-dom'
import React from 'react'

export default function Login() {
    const [errorMsg, setErrorMsg] = React.useState('')
    const { setUser } = useOutletContext()

    async function loginUser(formData) {
        const user = Object.fromEntries(formData)
        try {
            console.log(user.email, user.password)
            const res = await fetch('/api/auth/login', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: user.email,
                    password: user.password
                })
            })
            const data = await res.json()
            if (!res.ok) {
                setErrorMsg(data.error)
            } else {
                setErrorMsg(data.message)
                setUser(data)
                setTimeout(() => (window.location.href = '/'), 2000)
            }
        } catch (err) {
            console.log(err)
            setErrorMsg("Network error occured!")
        }

    }

    return (
        <div className="login-div">
            <h2>Sign in to your account!</h2>
            <form action={loginUser} id="login-form">
                <input type="text" id="email" name="email" placeholder="Email Address" required />
                <input type="password" id="password" name="password" placeholder="Password" required />
                <button type="submit" id="submit-btn">Sign in</button>
            </form>
            <p>{errorMsg}</p>
            <p>Don't have an account? <Link style={{ color: '#FF8C38', cursor: "pointer" }} to='/register'>Register here</Link></p>
        </div>
    )
}