import "./PopularDishes.css"

const PopularDishes = () => {
  return (
    <div className='populardish-section'>
        <h1 className='populardish-title'>MOST POPULAR DISHES</h1>
        <p className='populardish-description'>Get a taste of what everyone’s talking about. These are the Chutnée favorites our guests keep coming back for:</p>
        <div className='populardish-container'>
            <div className='populardish-item'>
                <img src="/populardish-1.jpg" alt="Chicken burger" className='populardish-img' />
                <p className='populardish-name'>CHICKEN BURGER</p>
            </div>
            <div className='populardish-item'>
                <img src="/populardish-2.jpg" alt="Pani poori" className='populardish-img' />
                <p className='populardish-name'>PANNI POORI</p>
            </div>
            <div className='populardish-item'>
                <img src="/populardish-3.jpg" alt="chocolate cake" className='populardish-img' />
                <p className='populardish-name'>CHOCOLATE CAKE</p>
            </div>
            <div className='populardish-item'>
                <img src="/populardish-4.jpg" alt="Mongo Shake" className='populardish-img' />
                <p className='populardish-name'>MONGO SHAKE</p>
            </div>
        </div>
    </div>
  )
}

export default PopularDishes