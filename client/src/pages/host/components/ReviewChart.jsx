export default function ReviewChart({allRatings}) {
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
        <>
            {reviewChart}
        </>
    )
}