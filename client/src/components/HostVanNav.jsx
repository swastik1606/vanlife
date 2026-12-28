import { Link, NavLink, useSearchParams } from "react-router-dom"

export default function HostVanNav({ van }) {
    return (
        <div className="host-van-nav-div">
            <div className="top-div">
                <img src={van.image_url} />
                <div className="van-info">
                    <span
                        id="type"
                        style={{ backgroundColor: van.type === 'simple' ? '#E17654' : van.type === 'rugged' ? '#115E59' : van.type === 'luxury' ? '#161616' : null }}>
                        {van.type}
                    </span>
                    <h2>{van.name}</h2>
                    <p><b>${van.price}</b>/day</p>
                </div>
            </div>
            <nav className="host-van-nav">
                <NavLink to='.' end>Details</NavLink>
                <NavLink to={`pricing`}>Pricing</NavLink>
                <NavLink to={`photos`}>Photos</NavLink>
                <NavLink to={`reviews`}>Reviews</NavLink>
            </nav>
        </div>
    )
}