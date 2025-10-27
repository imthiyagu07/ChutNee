import "./WatchOurReels.css"

const WatchOurReels = () => {
  return (
    <div className="reels-section">
        <h1 className="reels-title">WATCH OUR REELS</h1>
        <p className="reels-content">Get a taste of what everyone’s talking about. These are the Chutnée favorites our guests keep coming back for:</p>
        <div className="reels-container">
            <img src="/reels-1.jpg" alt="reels-img" className="reels-img" />
            <img src="/reels-2.png" alt="reels-img" className="reels-img" />
            <img src="/reels-3.jpg" alt="reels-img" className="reels-img" />
            <img src="/reels-4.jpg" alt="reels-img" className="reels-img" />
        </div>
    </div>
  )
}

export default WatchOurReels