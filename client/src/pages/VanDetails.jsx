import { useParams, Link } from "react-router-dom"
import React from "react"

export default function VanDetails() {
    const [van, setVan] = React.useState([])
    const [host, setHost] = React.useState(false)
    const { id } = useParams()

    React.useEffect(() => {
        const fetchVan = async () => {
            const res = await fetch(`/api/vans/${id}`)
            const data = await res.json()
            setVan(data[0])
        }

        const fetchHost = async () => {
            const res = await fetch(`/api/host/me`)
            const data = await res.json()
            setHost(data)
        }

        fetchHost()
        fetchVan()
    }, [])

    return (
        <div className="van-details-page">
            <Link id="back-to-vans" to='/vans'><i className="fa-solid fa-arrow-left"></i> <p>Back to all vans</p></Link>
            <img src={van.image_url} />
            <div className="van-info">
                <span
                    id="type"
                    style={{ backgroundColor: van.type === 'simple' ? '#E17654' : van.type === 'rugged' ? '#115E59' : van.type === 'luxury' ? '#161616' : null }}>
                    {van.type}
                </span>
                <h3 id="van-name">{van.name}</h3>
                <p id="price">$<b>{van.price}</b>/day</p>
                <p>{van.description}</p>
                {host.host_id===van.host_id ? <button>Edit Van</button> : <button>Rent this van</button>}
            </div>
        </div>
    )
}