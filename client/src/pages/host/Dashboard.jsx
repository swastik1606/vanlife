import React from "react"
import { Link } from "react-router-dom"
import VanList from "./components/VanList.jsx"

export default function Dashboard() {
    const [isHost, setIsHost] = React.useState(false)
    const [user, setUser] = React.useState('')
    const [errorTxt, setErrorTxt] = React.useState('')

    React.useEffect(() => {
        const getHost = async () => {
            const res = await fetch('/api/host/me')
            const data = await res.json()
            if (!res.ok) {
                setErrorTxt(data.error)
                return setIsHost(false)
            }
            console.log(data)
            setIsHost(true)
        }

        const getUser = async () => {
            const res = await fetch('/api/auth/me')
            const data = await res.json()
            setUser(data)
        }

        getHost()
        getUser()
    }, [])

    async function registerHost() {
        const res = await fetch('/api/host/register')
        const data = await res.json()
        if (!res.ok) {
            setErrorTxt(data.error)
            return res.status === 401 ? setTimeout(() => {
                window.location.href = '/login'
            }, 2000) : null
        }
        setIsHost(true)
        console.log(data)
    }

    return (
        <>
            {isHost ?
                <div className="host-dash">
                    <h2 id="greeting">Welcome {user.name}!</h2>
                    <div className="review-div">
                        <div className="left-div">
                            <h3>Review Score </h3>
                            <span><i className="fa-solid fa-star"></i> <b>5.0</b>/5</span>
                        </div>
                        <p><Link to='reviews'>Details</Link></p>
                    </div>
                    <div className="vans-div">
                        <div className="top-div">
                            <h3>Your listed Vans</h3>
                            <p><Link to='vans'>View all</Link></p>
                        </div>
                        <VanList max={3} />
                    </div>
                </div>
                :
                <div className="host-init-dash">
                    <h1>Want to list your vans?</h1>
                    <button id="become-host-btn" onClick={registerHost}>Become host</button>
                </div>
            }
            <p id="error-txt">{errorTxt}</p>
        </>

    )
}