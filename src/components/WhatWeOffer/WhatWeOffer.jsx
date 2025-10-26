import "./WhatWeOffer.css"

const WhatWeOffer = () => {
  return (
    <div className='whatweoffer-section'>
        <h1 className="whatweoffer-title">WHAT WE OFFER</h1>
        <div className="whatweoffer-container">
            <div className="whatweoffer-item">
                <img src="/whatweoffer-1.png" alt="breakfast" className="whatweoffer-img" />
                <p>BREAKFAST</p>
            </div>
            <div className="whatweoffer-item">
                <img src="/whatweoffer-2.png" alt="streetfood" className="whatweoffer-img" />
                <p>STREET FOOD</p>
            </div>
            <div className="whatweoffer-item">
                <img src="/whatweoffer-3.png" alt="Desserts" className="whatweoffer-img" />
                <p>DESSERTS</p>
            </div>
            <div className="whatweoffer-item">
                <img src="/whatweoffer-4.png" alt="Chaii" className="whatweoffer-img" />
                <p>CHAII</p>
            </div>
            <div className="whatweoffer-item">
                <img src="/whatweoffer-5.png" alt="Hotdrinks" className="whatweoffer-img" />
                <p>HOT DRINKS</p>
            </div>
            <div className="whatweoffer-item">
                <img src="/whatweoffer-6.png" alt="colddrinks" className="whatweoffer-img" />
                <p>COLD DRINKS</p>
            </div>
        </div>
    </div>
  )
}

export default WhatWeOffer