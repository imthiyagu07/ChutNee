import Navbar from "../Header/Navbar"
import "./Hero.css"

const Hero = () => {
  return (
    <div className='hero-section'>
        <Navbar />
        <div className="hero-container">
            <h1 className="hero-title">WELCOME TO CHUTNEE</h1>
            <div className="call-to-action">
                <button className="view-menu-btn">VIEW MENU &gt;</button>
                <button className="book-table-btn">BOOK A TABLE &gt;</button>
            </div>
        </div>
    </div>
  )
}

export default Hero