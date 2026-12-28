import React from "react"

export default function Reviews() {
    const [allReviews, setAllReviews] = React.useState([])

    React.useEffect(() => {
        const fetchReviews = async () => {
            const res = await fetch(`/api/vans/host/reviews`)
            const data = await res.json()
            setAllReviews(data)
        }

        fetchReviews()
    }, [])

    let reviewsArr = []

    allReviews.map((reviews) => {
        reviews.reviews.map((review) => {
            reviewsArr.push(review)
        })
    })

    const reviewEl = reviewsArr.map((review) => {
        const starsArr = []

        for (let i = 0; i < review.rating; i++) {
            starsArr.push(<i className='fa-solid fa-star' />)
        }

        return (
            <div key={review.text} className='review-div'>
                <p id='stars'>{starsArr}</p>
                <div className='info-div'>
                    <p>{review.name}</p>
                    <span>{review.date}</span>
                </div>
                <p id='review-text'>{review.text}</p>
            </div>
        )
    })

    const allRatings = []
    allReviews.map((reviews) => {
        reviews.reviews.map((review) => {
            allRatings.push(Number(review.rating))
        })
    })

    const avgRating = Math.floor(allRatings.reduce((sum, rating) => sum + rating, 0) / allRatings.length * 100) / 100
    const fiveStarRatings = allRatings.filter((rating) => rating === 5)
    const fourStarRatings = allRatings.filter((rating) => rating === 4)
    const threeStarRatings = allRatings.filter((rating) => rating === 3)
    const twoStarRatings = allRatings.filter((rating) => rating === 2)
    const oneStarRatings = allRatings.filter((rating) => rating === 1)

    const reviewChart =
        <div className='review-chart'>
            <div className='review-line-div'>
                <span>5 stars</span>
                <div className='review-line'>
                    <div style={{ width: `${Math.floor((fiveStarRatings.length / allRatings.length) * 100)}%` }} className='review-fill' />
                </div>
                <span>{Math.floor((fiveStarRatings.length / allRatings.length) * 100)} %</span>
            </div>
            <div className='review-line-div'>
                <span>4 stars</span>
                <div className='review-line'>
                    <div style={{ width: `${Math.floor((fourStarRatings.length / allRatings.length) * 100)}%` }} className='review-fill' />
                </div>
                <span>{Math.floor((fourStarRatings.length / allRatings.length) * 100)} %</span>
            </div>
            <div className='review-line-div'>
                <span>3 stars</span>
                <div className='review-line'>
                    <div style={{ width: `${Math.floor((threeStarRatings.length / allRatings.length) * 100)}%` }} className='review-fill' />
                </div>
                <span>{Math.floor((threeStarRatings.length / allRatings.length) * 100)} %</span>
            </div>
            <div className='review-line-div'>
                <span>2 stars</span>
                <div className='review-line'>
                    <div style={{ width: `${Math.floor((twoStarRatings.length / allRatings.length) * 100)}%` }} className='review-fill' />
                </div>
                <span>{Math.floor((twoStarRatings.length / allRatings.length) * 100)} %</span>
            </div>
            <div className='review-line-div'>
                <span>1 stars</span>
                <div className='review-line'>
                    <div style={{ width: `${Math.floor((oneStarRatings.length / allRatings.length) * 100)}%` }} className='review-fill' />
                </div>
                <span>{Math.floor((oneStarRatings.length / allRatings.length) * 100)} %</span>
            </div>
        </div>

    return (
        <div className="review-page-div">
            <h1>Your Reviews</h1>
            <div className='overall-rating-div'>
                <h3>{avgRating}</h3>
                <i className='fa-solid fa-star' />
                <span>overall rating</span>
            </div>
            {reviewChart}
            <h3>Reviews ({reviewsArr.length})</h3>
            {!allReviews ? <h3>You don't have any reviews yet!</h3> : reviewEl}
        </div>
    )
}