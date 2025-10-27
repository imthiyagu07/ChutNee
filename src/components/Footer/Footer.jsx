import "./Footer.css"

import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { FaSnapchat } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="footer-section">
        <img src="/logo.png" alt="logo" className="logo" />
        <ul>
            <li>OUR STORY</li>
            <li>MENU</li>
            <li>AFTERNOON TEA</li>
            <li>EVENTS</li>
            <li>CHUTNEE FAMILY</li>
            <li>CONTACT</li>
        </ul>
        <span className="arange-row">
            <FaLocationDot />
            <p className="footer-text">124 The Broadway, Southall, London, UB1 1QF</p>
        </span>
        <span className="arange-row">
            <FaPhone />
            <p className="footer-text">02085711688</p>     
        </span>
        <div className="info-bar-container">
            <FaSnapchat />
            <FaInstagram />
            <FaTiktok />
        </div>
        <hr className="hortizontal-line" />
        <p className="copyright">Copyright 2024 © All Right Reserved. Developed By Foood.ai</p>
    </div>
  )
}

export default Footer