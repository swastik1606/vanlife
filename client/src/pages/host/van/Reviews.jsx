import React from "react"
import { useOutletContext } from "react-router-dom"
import ReviewList from "../components/ReviewList.jsx"

export default function Reviews() {
    const { van } = useOutletContext()
    const [allReviews, setAllReviews] = React.useState([])
    console.log(van)

    React.useEffect(() => {
        if(!van?.van_id) return

        const fetchVanReviews = async () => {
            const res = await fetch(`/api/vans/${van.van_id}/reviews`)
            const data = await res.json()
            setAllReviews(data)
        }

        fetchVanReviews()
    }, [van?.van_id])

    if(!van) return <h1>Loading...</h1>

    return (
        <>
            <ReviewList allReviews={allReviews}/>
        </>
    )
}