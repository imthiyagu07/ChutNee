import "./Reviews.css"

const Reviews = () => {
  return (
    <div className="reviews-section">
        <h1 className="reviews-title">ABOUT US <br /> LOVE ABOUT US</h1>
        <div className="reviews-container">
            <div className="reviews-item box-1">
                <img src="/5-star.png" alt="5-star" className="star-img" />
                <p className="review-text">NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal.</p>
                <h3 className="reviewer-name">Anu Ajit</h3>
            </div>
            <div className="reviews-item-2">
                <img src="/review-1.jpg" alt="review-img" className="review-img" />
            </div>
            <div className="reviews-item-3">
                <img src="/review-2.png" alt="review-img" className="review-img" />
            </div>
            <div className="reviews-item box-4">
                <img src="/5-star.png" alt="5-star" className="star-img"  />
                <p className="review-text">NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal.</p>
                <h3 className="reviewer-name">Anu Ajit</h3>
            </div>
            <div className="reviews-item box-5">
                <img src="/5-star.png" alt="5-star" className="star-img" />
                <p className="review-text">NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal.</p>
                <h3 className="reviewer-name">Anu Ajit</h3>
            </div>
            <div className="reviews-item-6">
                <img src="/review-3.jpg" alt="review-img" className="review-img" />
            </div>
        </div>
    </div>
  )
}

export default Reviews