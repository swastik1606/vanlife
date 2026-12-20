import React from "react"
import { NavLink, Link } from "react-router-dom"

export default function Header(props) {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false)
    console.log(props.data)

    React.useEffect(() => {
        props.data.id ? setIsLoggedIn(true) : setIsLoggedIn(false)
    }, [props.data])

    console.log('isLoggedIn:', isLoggedIn)

    async function logoutUser() {
        const res = await fetch('/api/auth/logout')
        const data = await res.json()
        setIsLoggedIn(false)
        window.location.href = '/'
    }

    return (
        <header>
            <h1><Link to='/'>#VANLIFE</Link></h1>
            <nav>
                {isLoggedIn ? <NavLink to='/host'><p>Host</p></NavLink> : null}
                <NavLink to='/about'><p>About</p></NavLink>
                <NavLink to='/vans'><p>Vans</p></NavLink>
                {isLoggedIn ? null : <NavLink to='/register'><i className="fa-regular fa-circle-user"></i></NavLink>}
                {isLoggedIn ? <NavLink to='/my-vans'><p>My Vans</p></NavLink> : null}
                {isLoggedIn ? <p id="logout-btn" onClick={logoutUser}>Logout</p> : null}
            </nav>
        </header >
    )
}