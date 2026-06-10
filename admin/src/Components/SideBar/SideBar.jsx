import React from 'react'
import {Link} from 'react-router-dom'
import './SideBar.css'
import add from '../../assets/addproduct.png'
import list from '../../assets/list.png'
import Cart from '../../assets/Cart.png'
const SideBar = () => {
  return (
    <div className='sidebar'>
      <Link to={'/addproduct'} style={{textDecoration:"none"}}>
            <div className="sidebar-item">
                <img src={add} alt="" />
                <p>Ajouter produit</p>
            </div>
        </Link>
        <Link to={'/listproduct'} style={{textDecoration:"none"}}>
            <div className="sidebar-item">
                <img src={list} alt="" />
                <p>Liste des produits</p>
            </div>
        </Link>
        
        <Link to={'/order'} style={{textDecoration:"none"}}>
            <div className="sidebar-item">
                <img src={Cart} alt="" />
                <p>Liste des commandes</p>
            </div>
        </Link>
    </div>
  )
}

export default SideBar
