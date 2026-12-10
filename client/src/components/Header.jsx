import { NavLink } from "react-router-dom"

export default function Header() {
    return (
        <header>
            <h1>#VANLIFE</h1>
            <nav>
                <p>Host</p>
                <p>About</p>
                <p>Vans</p>
                <NavLink to='/register'><i className="fa-regular fa-circle-user"></i></NavLink>
            </nav>
        </header>
    )
}