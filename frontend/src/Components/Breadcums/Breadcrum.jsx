import React from 'react'
import './Breadcrum.css'
import arrow from '../Assets/arrow.png'
const Breadcrum = (props) => {
  const {product}=props;

  return (
    <div className='breadcrum' >
      Accueil <img style={{ width: "10px" }} src={arrow} alt="" />{product.category} <img style={{ width: "10px" }} src={arrow} alt="" />{product.model}
    </div>
  )
}

export default Breadcrum
