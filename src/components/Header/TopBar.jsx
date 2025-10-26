import "./Header.css"

import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { FaSnapchat } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa6";

const TopBar = () => {
  return (
    <div className="info-bar">

        <div className="info-bar-container">

            <span className="arange-row">

                <FaLocationDot className="icon" />

                <p className="info-bar-text">124 The Broadway, Southall, London, UB1 1QF</p>

            </span>

            <span className="arange-row">

                <FaPhone className="icon" />

                <p className="info-bar-text">02085711688</p>
                
            </span>

        </div>

        <div className="info-bar-container">

            <FaSnapchat className="icon" />

            <FaInstagram className="icon" />

            <FaTiktok className="icon" />

        </div>
    </div>
  )
}

export default TopBar