import React from 'react'
import "./Footer.css"
function Footer() {
  return (
    <>
       <footer>
       <div className="container">
            <div className="ftop">
                <div className="logof">
                    <img src="./public/images/logo2.svg" alt="" />
                </div>
                <div className="ficons">
                    <img src="./public/images/Socials.svg" alt="" />
                </div>
            </div>
            <hr />

            <div className="fmain">
            <div className="fleft">
                <p>Let’s start working together</p>
                <h1>info@stylusmarketing.ca</h1>
                <p>© Copyright 2023 by Stylus Marketing</p>
            </div>
            <div className="fright">
                <div className="connect">
                    <div className="constus">
                        <p>Contact Us</p>
                        <p>About Us</p>
                        <p>Services</p>
                        <p>Hiring</p>
                        <p>Our Blog</p>
                    </div>

                    <div className="constus">
                        <p> Website Development</p>
                        <p>SEO Services </p>
                        <p>Social Media Marketing</p>
                        <p>Google Ads Management</p>
                        
                    </div>
                </div>
                <div className="finput">
                    <input placeholder='Enter your email to subscribe' type="text" />
                    <button>Subscribe</button>
                </div>
            </div>
            </div>
        </div>
       </footer>
    </>
  )
}

export default Footer