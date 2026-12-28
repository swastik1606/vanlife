import React from "react"
import { Link, useOutletContext } from "react-router-dom"
import VanList from "./components/VanList.jsx"

export default function Dashboard() {
    const [isHost, setIsHost] = React.useState(false)
    const { user, errorMsg, allReviews } = useOutletContext()
    const [errorTxt, setErrorTxt] = React.useState('')

    const allRatings = []
    allReviews.map((reviews) => {
        reviews.reviews.map((review) => {
            allRatings.push(Number(review.rating))
        })
    })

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

        getHost()
    }, [])

    async function registerHost() {
        const res = await fetch('/api/host/register')
        const data = await res.json()
        if (!res.ok) {
            setErrorTxt(data.error)
            return res.status === 401 ? setTimeout(() => {
                window.location.href = '/login'
            }, 1000) : null
        }
        setIsHost(true)
        console.log(data)
    }

    return (
        <>
            {isHost ?
                <div className="host-dash">
                    <h2 id="greeting">Welcome {user?.name || "Host"}!</h2>
                    <div className="review-div">
                        <div className="left-div">
                            <h3>Review Score </h3>
                            <span><i className="fa-solid fa-star"></i>
                                <b>{Math.floor(allRatings.reduce((sum, rating) => sum + rating, 0) / allRatings.length * 100) / 100 || ""}</b>/5
                            </span>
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
                    <p id="error-txt">{errorTxt || errorMsg}</p>
                </div>
                :
                <div className="host-init-dash">
                    <h1>Want to list your vans?</h1>
                    <button id="become-host-btn" onClick={registerHost}>Become host</button>
                    <p id="error-txt">{errorTxt || errorMsg}</p>
                </div>
            }
        </>

    )
}