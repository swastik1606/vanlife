import React from "react"

export default function Vans(props) {
    const [vans, setVans] = React.useState([])

    React.useState(() => {
        const fetchVans = async () => {
            const res = await fetch('/api/vans/all')
            const data = await res.json()
            console.log(data)
            if (props.max) {
                setVans(data.slice(0, 3))
            } else {
                setVans(data)
            }
        }
        fetchVans()
    }, [])

    const vanEl = vans.map((van) => {
        return (
            <div key={van.van_id} className="van-card">
                <img src={van.image_url} />
                <div className="left-div">
                    <h3>{van.name}</h3>
                    <span>{van.visibility}</span>
                    <p>{van.price}</p>
                </div>
            </div>
        )
    })

    return (
        <div className="vans-public-page">
            <h3>Explore our van options</h3>
            <div className="vans-cards">
                {vanEl}
            </div>
        </div>
    )
} 