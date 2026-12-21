import React from "react"
import dayjs from "dayjs"
import { Link } from "react-router-dom"

export default function RentedVans() {
    const [vans, setVans] = React.useState([])
    const [isShown, setIsShown] = React.useState(false)

    React.useEffect(() => {
        const fetchVans = async () => {
            const res = await fetch('/api/vans/rent/all')
            const data = await res.json()
            setVans(data)
        }
        fetchVans()
    }, [])

    async function handleVanRelease(amtDue, vanName, vanId) {
        const payRent = async () => {
            const res = await fetch('/api/vans/rent/pay', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: amtDue,
                    name: vanName,
                    id: vanId
                })
            })
            const data = await res.json()
            setTimeout(() => { window.location.href = data.url }, 2000)
        }
        payRent()
    }

    const today = dayjs()

    function TakeAction() {
        const van = isShown
        const dayDiff = today.diff(dayjs(van.rent_date), 'day') + 1
        const amtDue = dayDiff * van.price
        return (
            <div className="van-action-page">
                <i onClick={() => setIsShown(false)} className="fa-regular fa-circle-xmark"></i>
                <img src={van.image_url} />
                <h3 id="name">{van.name}</h3>
                <div className="rent-info">
                    <div>
                        <h3>Days rented</h3>
                        <p>{dayDiff} Days</p>
                    </div>
                    <div>
                        <h3>Amount due</h3>
                        <p>${amtDue}</p>
                    </div>
                </div>
                <div>
                    <button><Link to={`/vans/${van.van_id}`}>View listing</Link></button>
                    <button onClick={() => handleVanRelease(amtDue, van.name, van.van_id)}>Pay & Release</button>
                </div>
            </div>
        )
    }

    const vanEl = vans.length > 0 ? vans.map((van) => {
        return (
            <div key={van.van_id} className="rented-van-el" onClick={() => setIsShown(van)}>
                <img src={van.image_url} />
                <div className="right-div">
                    <h3>{van.name} </h3><span>(since {van.rent_date.slice(0, 10)})</span>
                    <div className="van-info">
                        <p style={{ backgroundColor: van.type === 'simple' ? '#E17654' : van.type === 'rugged' ? '#115E59' : van.type === 'luxury' ? '#161616' : null }}
                            id="type">
                            {van.type}
                        </p>
                        <p id="van-price">${van.price}/day</p>
                    </div>
                    <div className="rent-info">
                        <div>
                            <h3>Days rented</h3>
                            <p>{today.diff(dayjs(van.rent_date), 'day') + 1} Days</p>
                        </div>
                        <div>
                            <h3>Amount due</h3>
                            <p>${(today.diff(dayjs(van.rent_date), 'day') + 1) * van.price}</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }) : null

    return (
        <>
            <div className="rented-vans-page">
                <div className="rented-vans-list">
                    {vans.length === 0 ?
                        <div className="rent-prompt">
                            <h2>You currently haven't rented any vans yet!</h2>
                            <button><Link to='/vans'>Rent vans</Link></button>
                        </div>
                        : <>
                            <h3>Your Rented Vans</h3>
                            {vanEl}
                        </>
                    }
                </div>
            </div>
            {isShown ? <TakeAction /> : null}
        </>
    )
}