import React, { useContext, useState } from 'react'
import './CartItems.css'
import { ShopContext } from '../../Context/shopContext'
import remove from '../Assets/remove.png'

const CartItems = () => {

  const { ALL_PRODUCTS, addToCart, cartItems, removeFromCart, getTotalCartAmount } = useContext(ShopContext)

  const [message, setMessage] = useState("")

  const handleClick = () => {
    setMessage("La commande est passée ")
  }

  return (
    <div className='cartitems'>
      
      <div className="cartitems-format-main">
        <p>produit</p>
        <p>modele</p>
        <p>prix</p>
        <p>quantite</p>
        <p>supprimer</p>
      </div>
      <hr />

      {ALL_PRODUCTS.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className='cartitems-format cartitems-format-main'>
                <img src={e.image} alt="" className='carticon-product-icon' />
                <p>{e.model}</p>
                <p>{e.price * cartItems[e.id]} dt</p>
                <button 
                  className='cartitems-quantity' 
                  onClick={() => addToCart(e.id)}
                >
                  {cartItems[e.id]}
                </button>
                <img 
                  src={remove} 
                  onClick={() => removeFromCart(e.id)} 
                  alt="" 
                  className='remove' 
                />
              </div>
              <hr />
            </div>
          )
        }
        return null
      })}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Total du panier</h1>

          <div>
            <div className="cartitems-total-item">
              <p>Total partiel</p>
              <p>{getTotalCartAmount()} dt</p>
            </div>
            <hr />

            <div className="cartitems-total-item">
              <p>Livraison</p>
              <p>7 dt</p>
            </div>
            <hr />

            <div className="cartitems-total-item">
              <p>Totale</p>
              <p>{getTotalCartAmount() + 7} dt</p>
            </div>
          </div>

          <div>
            <button onClick={handleClick}>
              Valider la commande
            </button>

            <span style={{ marginLeft: "10px", color: "green" }}>
              {message}
            </span>
          </div>

        </div>
      </div>

    </div>
  )
}

export default CartItems