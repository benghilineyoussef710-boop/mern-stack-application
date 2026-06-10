import React, { useContext } from 'react'
import { ShopContext } from '../Context/shopContext'
import { useParams } from 'react-router-dom';
import Breadcrum from '../Components/Breadcums/Breadcrum';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';


const Product = () => {
    const {ALL_PRODUCTS}=useContext(ShopContext);
    const {productId}=useParams();
    const product = ALL_PRODUCTS.find((e)=>e.id === Number(productId))
    return (
    <div>
      <img src="logo.png" alt="" />
      <Breadcrum product={product}/>
      <ProductDisplay product={product}/>
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  )
}

export default Product
