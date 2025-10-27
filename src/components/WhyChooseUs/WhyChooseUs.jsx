import './WhyChooseUs.css'

const WhyChooseUs = () => {
  return (
    <div className='whychooseus-section'>
        <div className='whychooseus-header'>
            <div>
                <h1 className='whychooseus-title'>WHY CHOOSE CHUTNEE</h1>
                <h4 className='whychooseus-quote'>Fresh Flavours. Authentic Vibes.</h4>
                <p className='whychooseus-description'>Discover bold, South Asian-inspired cuisine in the heart of Southall. From indulgent halal breakfasts to refined fusion plates, 
                Chutnée blends tradition with modern flair — all served in a vibrant, welcoming space.</p>
            </div>
            <img src="/whychooseus.png" alt="why choose CHUTNEE image" className='whychooseus-img' />
        </div>
        <div className='whychooseus-container'>
            <div className='whychooseus-item'>
                <h1 className='percentage'>100%</h1>
                <p className='small-text'>Locally Sourced Ingredients</p>
            </div>
            <div className='whychooseus-item'>
                <h1 className='percentage'>98%</h1>
                <p className='small-text'>Friendly, Attentive Service</p>
            </div>
            <div className='whychooseus-item'>
                <h1 className='percentage'>99%</h1>
                <p className='small-text'>Perfect for Social Gatherings</p>
            </div>
        </div>
    </div>
  )
}

export default WhyChooseUs