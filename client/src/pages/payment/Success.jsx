import { data, useNavigate, useSearchParams } from "react-router-dom"
import React from "react"

export default function Success() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [errorMsg, setErrorMsg] = React.useState('')
    const sessionId = searchParams.get('session_id')
    const vanId = searchParams.get('van_id')
    const navigate = useNavigate()
    console.log(sessionId)

    if (!sessionId) {
        window.location.href = '/'
    }

    React.useEffect(() => {
        const releaseVan = async () => {
            const res = await fetch(`/api/vans/rent/release/${vanId}/${sessionId}`)
            const data = await res.json()
            console.log(data)
            if (res.ok) {
                setErrorMsg(data.message)
                setTimeout(navigate("/my-vans", {
                    state: { hasPaid: true, id: vanId }
                }), 1200)
            } else if (!res.ok) {
                setErrorMsg(data.error)
            }
        }

        releaseVan()
    }, [sessionId])

    return (
        <div className="success-page">
            <i style={{ color: "green" }} className="fa-solid fa-circle-check"></i>
            <h2>Your payment was successful!</h2>
            <p>{errorMsg || ""}</p>
        </div>
    )
}