import './About.css'

const About = () => {
  return (
    <div className='about-section'>
        <div>
            <h1 className='about-title'>WHERE TRADITION MEETS INNOVATION IN EVERY BITE.</h1>
            <p className='about-description'>Founded by a passionate husband-and-wife duo, Chutnée is London’s go-to for a bold and refreshing twist on South Asian street food. Our dishes are crafted from cherished family recipes using hand-picked ingredients, blending authentic flavours with Western finesse.
            From signature chaii to inventive plates paired with our vibrant chutneys, every bite is made to surprise and comfort. More than a café, our House of Chaii is an experience—where rich teas, soulful food, and fusion delights bring the warmth of home to every dish</p>
            <button className='aboutus-btn'>VIEW ABOUT US &gt;</button>
        </div>
        <img src="/about.png" alt="about us" className='about-img' />
    </div>
  )
}

export default About