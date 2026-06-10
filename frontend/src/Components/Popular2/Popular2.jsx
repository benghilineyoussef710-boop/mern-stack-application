import React from 'react'
import './Popular2.css'
import { data_product2 } from "../Assets/allproducts/all_products";
import Item2 from '../Item2/Item2'
const Popular2 = () => {
  return (
    <div className='popular2'>
      <div className="popular2-item">
            {data_product2.map((item, i) => {
          return (
              <Item2
              key={i}
              name={item.name}
              image={item.image}   
              category={item.category}
        />
      );
      })}
      </div>
    </div>
  )
}
export default Popular2