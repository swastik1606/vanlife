import { data, useNavigate, useSearchParams } from "react-router-dom"
import React from "react"
import VanReviewPopup from "../../components/vans/VanReviewPopup.jsx"

export default function Success() {
    const [searchParams, setSearchParams] = useSearchParams()
    const navigate = useNavigate()
    const [errorMsg, setErrorMsg] = React.useState('')
    const [isShown, setIsShown] = React.useState(false)
    const sessionId = searchParams.get('session_id')
    const vanId = searchParams.get('van_id')
    // const navigate = useNavigate()

    if (!sessionId) {
        window.location.href = '/'
    }

    setTimeout(() => setIsShown(true), 1500)

    return (
        <div className="success-page">
            <i style={{ color: "green" }} className="fa-solid fa-circle-check"></i>
            <h2>Your payment was successful!</h2>
            <p>{errorMsg || ""}</p>
            {isShown ? <VanReviewPopup id={vanId} sessionId={sessionId} /> :
                <button id="release-van-btn" onClick={navigate("/my-vans", {
                    state: { hasPaid: true, id: vanId, sessionId: sessionId }
                })}>Release Van
                </button>}
        </div>
    )
}