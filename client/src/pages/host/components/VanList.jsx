import React from "react"
import { Link } from "react-router-dom"

export default function VanList(props) {
    const [vans, setVans] = React.useState([])
    const [errorMsg, setErrorMsg] = React.useState('')

    React.useState(() => {
        const fetchVans = async () => {
            const res = await fetch('/api/vans/host/all')
            const data = await res.json()
            if (props.max) {
                setVans(data.slice(0, props.max))
            } else {
                setVans(data)
            }
        }
        fetchVans()
    }, [])

    async function delistVan(vanId) {
        const res = await fetch(`/api/vans/delete/${vanId}`, {
            method: "DELETE"
        })
        const data = await res.json()
        if (!res.ok) {
            setErrorMsg(data.error)
        } else {
            setErrorMsg(data.message)
            window.location.reload()
        }
        console.log(data)
    }

    const vanEl = vans.length > 0 ? vans.map((van) => {
        return (
            <div key={van.van_id} className="van-el">
                <div className="left-div">
                    <img src={van.image_url} />
                    <div className="inner-div">
                        <h3>{van.name}</h3>
                        <p id="van-price">${van.price}/day</p>
                        <p className={van.visibility === 'private' ? 'private-van-tag' : 'public-van-tag'} id="visibility">{van.visibility}</p>
                    </div>
                </div>
                <div className="right-div">
                    <Link to={`/host/vans/edit/${van.van_id}`}><p>Edit</p></Link>
                    <Link to={`/host/vans/${van.van_id}`}><p>View</p></Link>
                </div>
                <button onClick={() => delistVan(van.van_id)} id="remove-van-btn"><i className="fa-solid fa-xmark"></i></button>
            </div>
        )
    }) : null

    return (
        <div className="van-list">
            {vans.length === 0 ?
                <div className="van-list-reminder">
                    <h2>You don't have any vans listed yet!</h2>
                    <button id="create-van-btn"><Link to='/host/vans/create'>+ Create</Link></button>
                </div>
                : vanEl}
            <p>{errorMsg}</p>
        </div>
    )
} 