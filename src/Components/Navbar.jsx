import React from 'react'
import logo from '../assets/logo.svg'
import './Navbar.scss'

import menu_open from '../assets/menu_open.svg'
import menu_close from '../assets/menu_close.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Navbar = () => {
  return (
    <div className='navbar'>
      <img src={logo} alt="Logo" />
      <img src={menu_open} alt="Open Menu" className='nav-mob-open'/>
      <ul className='nav-menu'>
        <img src={menu_close} alt="Close Menu" className="nav-mob-close" />
          <li><AnchorLink className='anchor-link' href='#home'>Home</AnchorLink></li>
          <li><AnchorLink className='anchor-link' offset={50} href='#about'>About me</AnchorLink></li>
          <li><AnchorLink className='anchor-link' offset={50} href='#services'>Services</AnchorLink></li>
          <li><AnchorLink className='anchor-link' offset={50} href='#mywork'>Portfolio</AnchorLink></li>
          <li><AnchorLink className='anchor-link' offset={50} href='#contact'>Contact</AnchorLink></li>
      </ul>
      <div className="connect">
          <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink>
      </div>
    </div>
  )
}

export default Navbar
