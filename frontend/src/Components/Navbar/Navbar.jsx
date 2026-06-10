import React, { useContext, useRef, useState } from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png';
import Cart from '../Assets/Cart.png';
import { Link } from 'react-router-dom';
import {ShopContext} from '../../Context/shopContext'

import nav_dropdown from '../Assets/arrow_down.png'

const Navbar = () => {
  const [menu,setMenu]=useState("shop");
  const {getTotalCartItems}=useContext(ShopContext)
  const menuRef=useRef();
  const dropdown_toggle=(e)=>{
      menuRef.current.classList.toggle('nav-menu-visible');
      e.target.classList.toggle('open');
  }

  return (
    <div className="navbar">
        <div className="nav-logo">
            <img src={logo} alt="" className='navlogo'/>
        </div>
        <img onClick={dropdown_toggle} className='nav-dropdown' src={nav_dropdown} alt="" />
        <ul ref={menuRef} className="nav-menu">
            <li onClick={()=>{setMenu("home")}}><Link style={{textDecoration : 'none'}} to='/' className='navlink'>Accueil</Link>{menu==="home"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("iphone")}}><Link style={{textDecoration : 'none'}} to='/iphone' className='navlink'>iphone</Link>{menu==="iphone"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("samsung")}}><Link style={{textDecoration : 'none'}} to='/samsung' className='navlink'>samsung</Link>{menu==="samsung"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("autre")}}><Link style={{textDecoration : 'none'}} to='/autre' className='navlink'>autre</Link>{menu==="autre"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("about")}}><Link style={{textDecoration : 'none'}} to='/about' className='navlink'>À propos</Link>{menu==="about"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("contact")}}><Link style={{textDecoration : 'none'}} to='/contact' className='navlink'>contact</Link>{menu==="contact"?<hr/>:<></>}</li>
        </ul>
        <div className="nav-login-cart">
            {localStorage.getItem('auth-token')
            ?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}} >Déconnexion</button>
            :<button onClick={()=>{setMenu("")}}><Link style={{textDecoration : 'none'}} to='/login' className='navlink'>connexion</Link></button>}
            
            <Link style={{textDecoration : 'none'}} to='/cart' className='navlink'><img src={Cart} alt="" className='cartlogo'/></Link>
            <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
    </div>
    
  )
}
export default Navbar
