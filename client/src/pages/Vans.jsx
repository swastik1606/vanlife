import React from "react"
import { Link, useSearchParams } from 'react-router-dom'

export default function Vans(props) {
    const [vans, setVans] = React.useState([])
    const [searchParams, setSearchParams] = useSearchParams()
    const typeFilter = searchParams.get('type')

    React.useState(() => {
        const fetchVans = async () => {
            const res = await fetch('/api/vans/all')
            const data = await res.json()
            setVans(data)
        }
        fetchVans()
    }, [])

    console.log('all vans:', vans)

    const vanEl =
        vans
            .filter(van => typeFilter ? van.type.toLowerCase() == typeFilter.toLowerCase() : van)
            .map((van) => {
                return (
                    <div onClick={() => window.location.href = `/vans/${van.van_id}`} key={van.van_id} className={`van-card ${van.user_id ? "sold-out" : ""}`}>
                        <img src={van.image_url} />
                        <div className="van-info">
                            <div className="left-div">
                                <h3>{van.name}</h3>
                                <span
                                    id="type"
                                    style={{ backgroundColor: van.type === 'simple' ? '#E17654' : van.type === 'rugged' ? '#115E59' : van.type === 'luxury' ? '#161616' : null }}>
                                    {van.type}
                                </span>
                            </div>
                            <p>${van.price}<br /><span>/day</span></p>
                        </div>
                    </div>
                )
            })

    return (
        <div className="vans-public-page">
            <h3 id="title">Explore our van options</h3>
            <div className="filters-div">
                <button className="simple-filter"><Link to='?type=simple'>Simple</Link></button>
                <button className="rugged-filter"><Link to='?type=rugged'>Rugged</Link></button>
                <button className="luxury-filter"><Link to='?type=luxury'>Luxury</Link></button>
                <p><Link to='.'>Clear filters</Link></p>
            </div>
            <div className="vans-cards">
                {vans.filter(van => typeFilter ? van.type.toLowerCase() == typeFilter.toLowerCase() : van).length === 0 ?
                    <h3>There are no current listings for {typeFilter != null ? typeFilter : ""} vans!</h3>
                    : vanEl}
            </div>
        </div>
    )
} 