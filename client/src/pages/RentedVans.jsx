import React from "react"
import dayjs from "dayjs"
import { Link, useLocation, useNavigate } from "react-router-dom"
import VanEl from "../components/vans/VanEl.jsx"
import VanActionModal from "../components/vans/VanActionModal.jsx"
import VanReviewPopup from "../components/vans/VanReviewPopup.jsx"

export default function RentedVans() {
    const [vans, setVans] = React.useState([])
    const [errorMsg, setErrorMsg] = React.useState('')
    const [isShown, setIsShown] = React.useState(false)
    const location = useLocation()
    const navigate = useNavigate()
    const { hasPaid, id, sessionId } = location.state || {}
    const today = dayjs()

    React.useEffect(() => {
        const fetchVans = async () => {
            const res = await fetch('/api/vans/rent/all')
            const data = await res.json()
            setVans(data)
        }
        fetchVans()

        if (hasPaid) {
            console.log(hasPaid)
            const releaseVan = async () => {
                const res = await fetch(`/api/vans/rent/release/${id}/${sessionId}`)
                const data = await res.json()
                console.log(data)
                if (res.ok) {
                    setErrorMsg(data.message)
                    navigate(location.pathname, { replace: true, state: null })
                    fetchVans()
                } else if (!res.ok) {
                    setErrorMsg(data.error)
                }
            }

            releaseVan()
        }
    }, [])


    return (
        <>
            <div className="rented-vans-page">
                <div className="rented-vans-list">
                    {vans.length === 0 ?
                        <div className="rent-prompt">
                            <h2>You currently haven't rented any vans yet!</h2>
                            <button><Link to='/vans'>Rent vans</Link></button>
                        </div>
                        : <>
                            <h3>Your Rented Vans</h3>
                            <VanEl vans={vans} setIsShown={setIsShown} today={today} />
                        </>
                    }
                </div>
                <p>{errorMsg}</p>
            </div>
            {isShown ? <VanActionModal today={today} setIsShown={setIsShown} isShown={isShown} /> : null}
        </>
    )
}