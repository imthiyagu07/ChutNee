import { PiHamburger } from "react-icons/pi";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <>
            <div className='navbar-container'>
                <img src="/logo.png" alt="CHUTNEE-logo" className='logo' />
                <div className="nav-links">
                    <p>OUR STORY</p>
                    <p>MENU</p>
                    <p>AFTERNOON TEA</p>
                    <p>EVENTS</p>
                    <p>CHUTNEE FAMILY</p>
                    <p>CONTACT</p>
                    <button className="reservation-btn">Reservation &gt;</button>
                </div>
                <button onClick={toggleMenu}>
                    {isOpen ? <IoMdClose className="nav-icon" /> : <PiHamburger className="nav-icon" />}
                </button>
            </div>
            <div className={`${isOpen ? "nav-items" : "hidden"}`}>
                <p>OUR STORY</p>
                <p>MENU</p>
                <p>AFTERNOON TEA</p>
                <p>EVENTS</p>
                <p>CHUTNEE FAMILY</p>
                <p>CONTACT</p>
                <button className="reservation-btn">Reservation &gt;</button>
            </div>
        </>
    )
}

export default Navbar