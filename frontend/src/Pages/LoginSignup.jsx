import React, { useState } from 'react'
import './CSS/loginsignup.css'
const LoginSignup = () => {
  const [state,setState]=useState("Connexion");
  const [formData,setFormData] = useState({
    nom:"",
    email:"",
    numero:"",
    password:""
  })
  const changeHandler = (e) =>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }
  const login = async ()=>{
      console.log(formData)
      
    let responseData;
    await fetch('http://localhost:4000/login',{
      method:'POST',
      headers:{
        Accept:'application/form-data',
        'Content-Type':'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response)=> response.json()).then((data)=>responseData=data)
    if(responseData.success){
      localStorage.setItem('auth-token',responseData.token);
      window.location.replace("/");
    }
    else{
      alert(responseData.errors)
    }
  }
  const signup = async ()=>{
    
    let responseData;
    await fetch('http://localhost:4000/signup',{
      method:'POST',
      headers:{
        Accept:'application/form-data',
        'Content-Type':'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response)=> response.json()).then((data)=>responseData=data)
    if(responseData.success){
      localStorage.setItem('auth-token',responseData.token);
      window.location.replace("/");
    }
    else{
      alert(responseData.errors)
    }
  }
  return (
    <div className='loginsignup'>
        <div className="loginsignup-container">
          <h1>
            {state}
          </h1>
          <div className="loginsignup-fields">
            {state==="Inscrire"?<input type="text" name="nom" id="" onChange={changeHandler} value={formData.nom} placeholder='votre nom'/> :<></>}
            {state==="Inscrire"?<input type="number" name="numero" onChange={changeHandler} value={formData.number} placeholder='votre numero de telephone (20 202 020)' id="" /> :<></>}
            <input type="email" name="email" value={formData.email} onChange={changeHandler} placeholder='votre mail' id="" />
            <input type="password" name="password" onChange={changeHandler} value={formData.password}  placeholder='mot de passe' id="" />
          </div>
          <button onClick={()=>{state==="Connexion"?login():signup()}}>Continues</button>
          {state==="Connexion"?
          <p className="loginsignup-login"> vous n etes pas inscris ? <span onClick={()=>{setState("Inscrire")}} className='loginsignup-login1'>inscrire</span></p>:
          <p className="loginsignup-login"> déja inscrit ? <span onClick={()=>{setState("Connexion")}} className='loginsignup-login1'> connexion</span></p>}
        </div>
    </div>
  )
}

export default LoginSignup
