import React, { useContext } from 'react'
import './ProductDisplay.css'

import { ShopContext } from '../../Context/shopContext';
const ProductDisplay = (props) => {
    const {product}=props;
    const {addToCart}=useContext(ShopContext)
  return (
    <div className='productdisplay' >
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img">
            <img src={product.image} alt="" className="productdisplay-main-img" />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.model} </h1>
        <div className="productdisplay-right-color">
        </div>
        <div className="productdisplay-right-price">
              {product.price}dt
        </div>
        
        <button onClick={()=>{addToCart(product.id)}} >Ajoutez au panier</button>
        <div className="desc">
            <h4 className="product-description">
            Smartphone performant avec écran HD, caméra haute résolution et batterie longue durée.
            Un design élégant et une expérience fluide pour un usage quotidien.
            </h4>

        </div>
      </div>
    </div>
  )
}

export default ProductDisplay
