import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'
import resume from '../../PDF/abhishek_jadhav.pdf'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="Abhishek Jadhav" />
      <h1><span>I’m Abhishek Jadhav,</span> a Front-End Developer based in India.</h1>
      <p>
        I specialize in building responsive and modern web applications using HTML, CSS3, JavaScript, React, and Tailwind CSS.
        Passionate about clean code, great UI, and learning new technologies.
      </p>

      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className='anchor-link' offset={50} href='#contact'>
            Connect With Me
          </AnchorLink>
        </div>
        <div className="hero-resume">
          <a href={resume} download="Abhishek_Jadhav_Resume.pdf">
            Download Resume
          </a>
        </div>
      </div>
    </div>
  )
}

export default Hero
