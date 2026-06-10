import React, { useEffect, useState } from 'react'
import './ListProduct.css'
import remove from '../../assets/remove.png'

const ListProduct = () => {
  const [allproducts,setAllProducts]=useState([]);

  const fetchInfo=async()=>{
    await fetch('http://localhost:4000/allproducts')
    .then((res)=>res.json())
    .then((data)=>{setAllProducts(data)});
  }

  useEffect(()=>{
    fetchInfo();
  },[])
  const remove_product = async (id)=>{
    await fetch('http://localhost:4000/removeproduct',{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type':'application/json',
      },
      body:JSON.stringify({id:id})
    })
    await fetchInfo();
  }
  return (
    <div className='list-product'>
      <h1>liste de tout les produits</h1>
      <div className="listproduct-format-main">
        <p>Produits</p>
        <p>Nom</p>
        <p>Prix</p>
        <p>Category</p>
        <p>Supprimer</p>
      </div>
      <div className="listproduct-allproducts">
        <hr />
        {allproducts.map((product,index)=>{
          return <><div key={index} className="listproduct-format-main listproduct-format">
              <img src={product.image} alt="" className="listproduct-product-icon" />
              <p>{product.model}</p>
              <p>{product.price}dt</p>
              <p>{product.category}</p>
              <img src={remove} onClick={()=>{remove_product(product.id)}} alt="" className="listproduct-remove-icon" />
          </div>
          <hr />
          </>
        })}
      </div>
    </div>
  )
}

export default ListProduct
