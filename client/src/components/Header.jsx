import React from "react"
import { NavLink, Link } from "react-router-dom"

export default function Header() {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false)

    React.useState(() => {
        const getUser = async () => {
            const res = await fetch('/api/auth/me')
            const data = await res.json()
            console.log(data)
            setIsLoggedIn(data.id ? true : false)
        }
        getUser()
    }, [])

    console.log(isLoggedIn)

    async function logoutUser() {
        const res = await fetch('/api/auth/logout')
        const data = await res.json()
        setIsLoggedIn(false)
    }

    return (
        <header>
            <h1><Link to='/'>#VANLIFE</Link></h1>
            <nav>
                {isLoggedIn ? <NavLink to='/host'>Host</NavLink> : null}
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/vans'>Vans</NavLink>
                {isLoggedIn ? null : <NavLink to='/register'><i className="fa-regular fa-circle-user"></i></NavLink>}
                {isLoggedIn ? <button onClick={logoutUser}>Logout</button> : null}
            </nav>
        </header >
    )
}