import { data, useSearchParams } from "react-router-dom"
import React from "react"

export default function Success() {
    const [searchParams, setSearchParams] = useSearchParams()
    const sessionId = searchParams.get('session_id')
    const vanId = searchParams.get('van_id')
    console.log(sessionId)

    if (!sessionId) {
        window.location.href = '/'
    }

    React.useEffect(() => {
        const releaseVan = async () => {
            const res = await fetch(`/api/vans/rent/release/${vanId}/${sessionId}`)
            const data = await res.json()
            if (res.ok) {
                setTimeout(() => window.location.href = '/my-vans', 1200)
            }
        }

        releaseVan()
    }, [sessionId])

    return (
        <div className="success-page">
            <i style={{ color: "green" }} className="fa-solid fa-circle-check"></i>
            <h2>Your payment was successful!</h2>
            <p>{data.message || ""}</p>
        </div>
    )
}