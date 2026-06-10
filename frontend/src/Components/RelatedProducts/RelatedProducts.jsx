import React from 'react'
import './RelatedProducts.css'
import { data_product } from '../Assets/allproducts/all_products'
import Item from '../Item/Item'
const RelatedProducts = () => {
  return (
    <div className='relatedproducts' >
        <h1>Produits similaires</h1>
        <hr />
        <div className="relatedproducts-item">
                    {data_product.map((item, i) => {
          return (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          )
        })}
        </div>
    </div>
  )
}

export default RelatedProducts
