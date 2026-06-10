import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo.png'
import instagram from '../Assets/instagram.png'
import facebook from '../Assets/facebook.png'
import whatsapp from '../Assets/whatsapp.png'
const Footer = () => {
  return (
    <div className='footer' >
      <div className="footer-logo">
        <img src={footer_logo} alt="" className='footer-logo'/>
      </div>
      <ul className="footer-links">
        <li>Accueil</li>
        <li>À propos</li>
        <li>contact</li>
      </ul>
      <div className="footer-social-icon">
        
            <div className="footer-icon-container">
                <img src={instagram} alt=""  className='icons' />
            </div>
            <div className="footer-icon-container">
              <img src={facebook} alt="" className='icons' />
            </div>
                        <div className="footer-icon-container">
              <img src={whatsapp} alt="" className='icons' />
            </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p> copyright @ 2025 - Tous droits réservés. </p>
      </div>
    </div>
  )
}

export default Footer
