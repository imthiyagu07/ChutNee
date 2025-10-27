import "./OurGallery.css"

const OurGallery = () => {
  return (
    <div className="OurGallery-section">
        <h1 className="OurGallery-title">OUR GALLERY</h1>
        <div className="reels-container">
            <img src="/reels-1.jpg" alt="reels-img" className="reels-img" />
            <img src="/review-1.jpg" alt="reels-img" className="reels-img" />
            <img src="/reels-3.jpg" alt="reels-img" className="reels-img" />
            <img src="/reels-4.jpg" alt="reels-img" className="reels-img" />
        </div>
    </div>
  )
}

export default OurGallery