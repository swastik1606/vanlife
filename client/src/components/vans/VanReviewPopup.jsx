import React from "react"
import { useNavigate } from "react-router-dom"
import Star from "../Star.jsx"

export default function VanReviewPopup({ id, sessionId }) {
    const [isShown, setIsShown] = React.useState(true)
    const navigate= useNavigate()
    const [starsClicked, setStarsClicked] = React.useState(0)
    const [errorTxt, setErrorTxt] = React.useState('')

    const starEl = []

    for (let i = 1; i <= 5; i++) {
        starEl.push(<Star onClick={() => setStarsClicked(i)} key={i} number={i} starsClicked={starsClicked} />)
    }

    async function submitReview(formData) {
        const res = await fetch(`/api/vans/rent/review/${id}/${sessionId}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                rating: starsClicked,
                text: formData.get('review-text')
            })
        })
        const data = await res.json()
        if (!res.ok) {
            setErrorTxt(data.error)
        } else if (res.ok) {
            setTimeout(navigate("/my-vans", {
                state: { hasPaid: true, id: id, sessionId: sessionId }
            }), 1200)
        }
        console.log(data)
    }

    return (
        <div style={{ display: isShown ? "flex" : "none" }} className="van-review-popup">
            <form action={submitReview}>
                <i onClick={() => setIsShown(false)} className="fa-solid fa-xmark"></i>
                <h1>Please review your experience!</h1>
                <div className="stars-div">
                    {starEl}
                </div>
                <textarea id="review" name="review-text" placeholder="Tell us about your experience!" />
                <button type="submit">Submit</button>
            </form>
            {errorTxt}
        </div>
    )
}