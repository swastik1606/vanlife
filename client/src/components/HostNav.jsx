import { NavLink } from "react-router-dom";

export default function HostNav() {
    return (
        <nav className="host-nav">
            <NavLink to='.' end>Dashboard</NavLink>
            <NavLink to='vans'>Vans</NavLink>
            <NavLink to='reviews'>Reviews</NavLink>
        </nav>
    )
}