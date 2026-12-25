import dayjs from "dayjs"
import { Link } from "react-router-dom"

export default function VanActionModal({ isShown, today, setIsShown }) {
    const van = isShown
    const dayDiff = today.diff(dayjs(van.rent_date), 'day') + 1
    const amtDue = dayDiff * van.price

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