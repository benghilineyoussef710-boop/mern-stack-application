import React from 'react'
import './Hero.css'
import hand from '../Assets/hand.png';
import arrow from '../Assets/arrow.png';
import hero from '../Assets/hero.jpg';
const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>nouvelle arrivages</h2>
        <div>
            <div className="hero-hand-icon">
                <p>nouvelle</p>
                <img className='lag' src={hand} alt="" />
            </div>
            <p>arrivage</p>
            <p>iphone 17|17pro|17pro max</p>
        </div>
        <div className="hero-latest-btn">
            <div className='dernier'>dernieres ajouts</div>
            <img src={arrow} alt="" className='lag'/>
        </div>
      </div>
      <div className="hero-right">
        <img src={hero} alt="" className='heroo'/>
      </div>
    </div>
  )
}

export default Hero
