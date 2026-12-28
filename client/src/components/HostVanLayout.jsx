import { Link, Outlet, useOutletContext, useParams } from "react-router-dom";
import HostVanNav from "./HostVanNav.jsx";
import React from "react";

export default function HostVanLayout() {
    const { allReviews } = useOutletContext()
    const { id } = useParams()
    const [van, setVan] = React.useState([])

    React.useEffect(() => {
        const fetchVan = async () => {
            const res = await fetch(`/api/vans/${id}`)
            const data = await res.json()
            setVan(data[0])
        }

        fetchVan()
    }, [])

    return (
        <div className="host-van-page">
            <span id="back-to-vans"><i className="fa-solid fa-arrow-left"></i><Link to='/host/vans'>Back to all Vans</Link></span>
            <div className="host-van-div">
                <HostVanNav van={van} />
                <Outlet context={{ allReviews, van }} />
            </div>
        </div>
    )
}