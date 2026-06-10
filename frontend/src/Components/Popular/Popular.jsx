import React, { useEffect, useState } from 'react'
import './Popular.css'

import Item from '../Item/Item'
const Popular = () => {


    const [popular,setPopular]=useState([])
    useEffect(()=>{
      fetch('http://localhost:4000/popular')
      .then((response)=>response.json())
      .then((data)=>setPopular(data))
    },[])

    

  return (
    <div className='popular'>
      <h1>produits speciaux</h1>
      <hr />
      <div className="popular-item">
            {popular.map((item, i) => {
          return (
              <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              price={item.price}
        />
      );
      })}
      </div>
    </div>
  )
}
export default Popular