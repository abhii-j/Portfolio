import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'

const Hero = () => {
  return (
    <div className='hero'>
      <img  src={profile_img} alt="" />
      <h1><span>I'am Abhi Jadhav,</span> frontend  developer based in INDIA.</h1>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorum ipsam rerum rem dolore possimus. Del</p>
      <div className="hero-action">
          <div className="hero-connect">Connect With Me</div>
          <div className="hero-resume">My Resume</div>
      </div>
    </div>
  )
}

export default Hero
