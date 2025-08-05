import React from 'react'
import "./Navbar.css"
function Navbar() {
  return (
    <>
<nav>
<div className="container">
    <div className="logo">
        <img src="./public/images/Logo.svg" alt="" />
    </div>
    <ul className='links'>
        <li><a href="">Home</a></li>
        <li><a href="">About</a></li>
        <li><a href="">Service</a></li>
        <li><a href="">Blog</a></li>
        <li><a href="">Careers</a></li>
        <li><a href="">Contact</a></li>
    </ul>
    </div>
</nav>
    </>
  )
}

export default Navbar