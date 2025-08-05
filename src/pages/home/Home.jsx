import React from 'react'
import "./Home.css"
function Home() {
  return (
    <>
<div className="container">
 <div className="hero">
 <div className="home1">
<img src="./public/images/socialshome.svg" alt="" />
<img src="./public/images/number.svg" alt="" />
  </div>

  <div className="home2">
<h1>More than <br />
just a design <br />
agency</h1>
<button>Discover More</button>
  </div>
  
 
  <div className="home3">
<img src="./public/images/homeimg1.png" alt="" />
  </div>

  <div className="home4">
    <img src="./public/images/homeing2.png" alt="" />
  </div>
 </div>

 <section className='section1'>
<img src="./public/images/section2.png" alt="" />
 </section>

 <section className='section2'>
 <div className="sc2img">
  <img src="./public/images/section2round.png" alt="" />
 </div>
  <div className="sc2info">
    <p className=''>About The Agency</p>
    <h1>We’re Top Notch & Best <br />
<span>Web Design & SEO <br /></span>
Agency</h1>
<p className='orange'>Lorem ipsum dolor sit amet consectetur. Metus vitae a aenean mi aenean nulla elementum eget viverra. Tellus phasellus velit aliquam.</p>


<p> Lorem ipsum dolor sit amet consectetur. Sagittis dignissim et tortor sem. Ut tempor velit magna aliquet dignissim in purus molestie congue. Imperdiet sit ante urna massa eu. Massa magna pellentesque rhoncus ornare ut. Ullamcorper varius. </p> 

<button>Discover More</button>

 </div>
 </section>

 <section className='section3'>
<h1>Web Design - Web  </h1>
<img src="./public/images/section3.png" alt="" />
 </section>

 <section className='section4'>
<div className="title">
  <p>What We’re Offering</p>
  <h1><span>Services</span> We’re Providing <br />
  To Our Customers</h1>
</div>
 </section>
</div>
    </>
  )
}

export default Home