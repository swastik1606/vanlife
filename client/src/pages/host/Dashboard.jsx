import React from "react"
import { Link } from "react-router-dom"

export default function Dashboard() {
    const [user, setUser] = React.useState('')

    React.useState(() => {
        const getUser = async () => {
            const res = await fetch('/auth/me')
            const user = await res.json()
            setUser(user)
        }
        getUser()
    }, [])

    return (
        <div className="host-dash">
            <h2>Welcome {user.name}!</h2>
            <div className="review-div">
                <h3>Review Score </h3>
                <p><i className="fa-solid fa-star"></i> x/5</p>
                <p><Link to='reviews'>Details</Link></p>
            </div>
            <div className="vans-div">
                <h3>Your listed Vans</h3>
                <p><Link to='vans'>View all</Link></p>
            </div>
        </div>
    )
}