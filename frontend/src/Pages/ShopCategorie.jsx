import React, { useContext ,useEffect,useState} from 'react'
import { ShopContext } from '../Context/shopContext'

import arrow_down from  '../Components/Assets/arrow_down.png'
import arrow_up from  '../Components/Assets/arrow_up.png'
import './CSS/ShopCategorie.css'
import Item from '../Components/Item/Item'
const ShopCategorie = (props) => {
        const [shop,setShop]=useState([])
        useEffect(()=>{
          fetch('http://localhost:4000/allproducts')
          .then((response)=>response.json())
          .then((data)=>setShop(data))

        },[])
  return (
    <div className="shop-category">
        <div className="shopcategory-indexSort">
          <p>
            <span></span>
          </p>
        </div>
        <div className="shopcategory-product">
          {
            shop.map((item,i)=>{
              if(props.category === item.category){
                return   <Item key={i} id={item.id} name={item.model} image={item.image} price={item.price}/>
              }
              else{return null;}
            })
          }
        </div>

    </div>
  )
}

export default ShopCategorie
