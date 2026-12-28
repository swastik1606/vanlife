export default function ReviewList({ allReviews }) {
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

    return (
        <>
            <h3>Reviews ({reviewsArr.length})</h3>
            {reviewEl}
        </>
    )
}