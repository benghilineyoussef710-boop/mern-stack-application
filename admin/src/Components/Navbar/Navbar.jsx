import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import user from '../../assets/user.png'

const Navbar = () => {
  return (
    <div className='navbar'>
        <img src={logo} alt="" className='nav-logo'/>
        <img src={user} alt="" className='nav-profile'/>
    </div>
  )
}

export default Navbar
