import { Outlet, useOutletContext } from "react-router-dom";
import HostNav from "./HostNav.jsx";
import React from "react";

export default function HostLayout() {
    const ctx = useOutletContext()
    const [allReviews, setAllReviews] = React.useState([])

    React.useEffect(() => {
        const fetchReviews = async () => {
            const res = await fetch(`/api/vans/host/reviews`)
            const data = await res.json()
            setAllReviews(data)
        }

        fetchReviews()
    }, [])

    return (
        <>
            <HostNav />
            <Outlet context={{ctx, allReviews}} />
        </>
    )
}