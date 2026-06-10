import React, { useState } from 'react'
import './AddProduct.css'
import upload from '../../assets/upload.png'
const AddProduct = () => {
  const [image,setImage] = useState(false);

  const imageHandler=(e)=>{
    setImage(e.target.files[0]);
  }
  const [productDetail,setProductDetail]= useState({
      model:"",
      image:"",
      category:"iphone",
      price:"",
  })
  const changeHandler = (e) =>{
    setProductDetail({...productDetail,[e.target.name]:e.target.value})
  }
  const Add_Product = async ()=>{
      if (!image) {
          alert("Veuillez sélectionner une image");
          return;
      }
      
      let responseData;
      let product = productDetail;


      let formData = new FormData();
      formData.append('image',image);

      await fetch('http://localhost:4000/upload',{
        method:'POST',
        headers:{
          Accept:'application/json'
        },
        body:formData,
      }).then((resp) => resp.json()).then((data)=>{responseData=data});

      if(responseData.success){

        product.image=responseData.image_url;
        
        await fetch('http://localhost:4000/addproduct',{
          method:'POST',
          headers:{
            Accept:'application/json',
            'Content-Type':'application/json',
          },
          body:JSON.stringify(product),
        }).then((resp)=>resp.json()).then((data)=>{
          data.success?alert("produit ajouter"):alert("produit non ajouter")
        })
        
      }
      console.log(productDetail);
  }
  return (
    <div className='add-product'>
        <div className="addproduct-itemfield">
          <p>Nom produit</p>
          <input value={productDetail.model} onChange={changeHandler} type="text" name="model" id=""  />
        </div>
        <div className="addproduct-price">
          <div className="addproduct-itemfield">
            <p>Prix</p>
            <input value={productDetail.price} onChange={changeHandler} type="number" name='price' />
          </div>
        </div>
        <div className="addproduct-itemfield">
          <p>Category</p>
          <select name="category" value={productDetail.category} onChange={changeHandler} className='add-prodct-selector' id="">
              <option value="iphone">iphone</option>
              <option value="samsung">samsung</option>
              <option value="autre">autre</option>
          </select>
        </div>
        <div className="addproduct-itemfield">
          <label htmlFor="file-input">
            <img src={image?URL.createObjectURL(image):upload} className='addproduct-thumbnail-img' alt="" />
          </label>
          <input onChange={imageHandler} type="file" name='image' id='file-input' hidden />
        </div>
        <button onClick={Add_Product} className='addproduct-btn' >Ajouter</button>
    </div>
  )
}

export default AddProduct 