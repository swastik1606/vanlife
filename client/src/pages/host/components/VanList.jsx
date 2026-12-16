import React from "react"
import { Link } from "react-router-dom"

export default function VanList(props) {
    const [vans, setVans] = React.useState([])

    React.useState(() => {
        const fetchVans = async () => {
            const res = await fetch('/api/vans/host/all')
            const data = await res.json()
            console.log(data)
            if (props.max) {
                setVans(data.slice(0, props.max))
            } else {
                setVans(data)
            }
        }
        fetchVans()
    }, [])

    const vanEl = vans.map((van) => {
        return (
            <div key={van.van_id} className="van-el">
                <div className="left-div">
                    <img src={van.image_url} />
                    <div className="inner-div">
                        <h3>{van.name}</h3>
                        <p className={van.visibility === 'private' ? 'private-van-tag' : 'public-van-tag'} id="visibility">{van.visibility}</p>
                        <p id="van-price">${van.price}/day</p>
                    </div>
                </div>
                <div className="right-div">
                    <Link to={`/host/vans/edit/${van.van_id}`}><p>Edit</p></Link>
                    <Link to={`/vans/${van.van_id}`}><p>View</p></Link>
                </div>
            </div>
        )
    })

    return (
        <div className="van-list">
            {vans.length === 0 ?
                <div className="van-list-reminder">
                    <h2>You don't have any vans listed yet!</h2>
                    <button id="create-van-btn"><Link to='/host/vans/create'>+ Create</Link></button>
                </div>
            : vanEl}
        </div>
    )
} 