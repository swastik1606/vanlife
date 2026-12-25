import dayjs from "dayjs"

export default function VanEl({ vans, setIsShown, today }) {

    const vanEl = vans.length > 0 ? vans.map((van) => {
        return (
            <div key={van.van_id} className="rented-van-el" onClick={() => setIsShown(van)}>
                <img src={van.image_url} />
                <div className="right-div">
                    <h3>{van.name} </h3><span>(since {van.rent_date.slice(0, 10)})</span>
                    <div className="van-info">
                        <p style={{ backgroundColor: van.type === 'simple' ? '#E17654' : van.type === 'rugged' ? '#115E59' : van.type === 'luxury' ? '#161616' : null }}
                            id="type">
                            {van.type}
                        </p>
                        <p id="van-price">${van.price}/day</p>
                    </div>
                    <div className="rent-info">
                        <div>
                            <h3>Days rented</h3>
                            <p>{today.diff(dayjs(van.rent_date), 'day') + 1} Days</p>
                        </div>
                        <div>
                            <h3>Amount due</h3>
                            <p>${(today.diff(dayjs(van.rent_date), 'day') + 1) * van.price}</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }) : null

    return (
        <>
            {vanEl}
        </>
    )
}