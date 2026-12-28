import { Link, NavLink, useSearchParams } from "react-router-dom"

export default function HostVanNav({ van }) {
    return (
        <div className="host-van-nav">
            <img src={van.image_url} />
            <div className="van-info">
                <span>{van.type}</span>
                <h2>{van.name}</h2>
                <p>${van.price}/day</p>
            </div>
            <nav>
                <NavLink to='.' end>Details</NavLink>
                <NavLink to={`pricing`}>Pricing</NavLink>
                <NavLink to={`photos`}>Photos</NavLink>
                <NavLink to={`reviews`}>Reviews</NavLink>
            </nav>
        </div>
    )
}