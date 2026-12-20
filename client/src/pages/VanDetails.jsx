import { useParams, Link, useOutletContext } from "react-router-dom"
import React from "react"

export default function VanDetails() {
    const [van, setVan] = React.useState([])
    // const [isRented, setIsRented] = React.useState(van.user_id ? true : 'yo')
    // console.log(isRented)
    const [errorMsg, setErrorMsg] = React.useState('')
    const [host, setHost] = React.useState(false)
    const { id } = useParams()
    const { user } = useOutletContext()

    React.useEffect(() => {
        const fetchVan = async () => {
            const res = await fetch(`/api/vans/${id}`)
            const data = await res.json()
            if (!res.ok) {
                return setErrorMsg(data.error)
            }
            setVan(data[0])
        }

        const fetchHost = async () => {
            const res = await fetch(`/api/host/me`)
            const data = await res.json()
            if (!res.ok) {
                return setErrorMsg(data.error)
            }
            setHost(data)
        }

        fetchHost()
        fetchVan()
    }, [])

    async function rentVan() {
        const res = await fetch(`/api/vans/rent/${van.van_id}`)
        const data = await res.json()
        console.log(data)
        if (res.ok) {
            return setErrorMsg(data.error)
        } else {
            setErrorMsg(data.message)
        }
    }

    const btnEl = van.user_id ?
        van.user_id === user.id ? <button>View Van</button> :
            <button>Sold Out</button>
        : host.host_id === van.host_id ?
            <button><Link to={`/host/vans/edit/${van.van_id}`}>Edit Van</Link></button>
            : <button onClick={rentVan}>Rent this van</button>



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
                {btnEl}
            </div>
            <p>{errorMsg}</p>
        </div>
    )
}