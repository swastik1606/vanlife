import React from "react"
import { useOutletContext } from "react-router-dom"
import ReviewList from "./components/ReviewList.jsx"
import ReviewChart from "./components/ReviewChart.jsx"

export default function Reviews() {
    const { allReviews } = useOutletContext()

    const allRatings = []
    allReviews.map((reviews) => {
        reviews.reviews.map((review) => {
            allRatings.push(Number(review.rating))
        })
    })

    const avgRating = Math.floor(allRatings.reduce((sum, rating) => sum + rating, 0) / allRatings.length * 100) / 100

    return (
        <div className="review-page-div">
            <h1>Your Reviews</h1>
            <div className='overall-rating-div'>
                <h3>{allReviews.length>0 ? avgRating : 'N/A'}</h3>
                <i className='fa-solid fa-star' />
                <span>overall rating</span>
            </div>
            {allReviews.length>0 ? <ReviewChart allRatings={allRatings}/> : null}
            {allReviews.length===0 ? <h3>You don't have any reviews yet!</h3> : <ReviewList allReviews={allReviews} />}
        </div>
    )
}