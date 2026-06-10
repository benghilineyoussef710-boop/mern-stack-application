const port=4000;
const express=require("express");
const app=express();
const mongoose = require("mongoose");
const jwt=require("jsonwebtoken");
const multer = require("multer");
const path=require("path");
const cors=require("cors");
const { type } = require("os");

app.use(express.json());
app.use(cors());

// connexion de base de donnés avec mongoDB
mongoose.connect("mongodb+srv://benghilineyoussef710_db_user:Admin12345@cluster0.clki784.mongodb.net/")

// creation de API

app.get("/",(req,res)=>{
    res.send("l app express marche")
})

// generateur des images

const storage =multer.diskStorage({
    destination: './upload/images',
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})
const upload=multer({storage:storage})

//creation de depot des images
app.use('/images',express.static('upload/images'))
app.post("/upload",upload.single('image'),(req,res)=>{
    res.json({
        success:1,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
    })
})
app.post("/upload-test", (req, res) => {
  res.json({ success: true })
})

// Schema pour la creation des produit
const Product = mongoose.model("Product", {
  id: {
    type: Number,
    
  },
  model: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now, 
  },
  available: {
    type: Boolean, 
    default: true,
  },
});


app.post('/addproduct',async (req,res)=>{
    let products = await Product.find({});
    let id;
    if(products.length>0){
      let last_product_array=products.slice(-1);
      let last_product = last_product_array[0];
      id=last_product.id+1;
    }else{
      id=1
    }
    const product = new Product({
        id:id,
        model:req.body.model,
        image:req.body.image,
        category:req.body.category,
        price:req.body.price,
    });
    
    await product.save();
    
    res.json({
        success:true,
        model:req.body.model,
    })
})

app.listen(port,(error)=>{
    if(!error){
        console.log("Le serveur marche en port "+port);
    }
    else
    {
        console.log("error : "+error)
    }
})
// creation d api pour la suppression des produits
app.post('/removeproduct',async(req,res)=>{
  await Product.findOneAndDelete({id:req.body.id})
  res.json({
     success:true,
     name:req.body.name
  })
})
// creation api pour l importation de tous les produits
app.get('/allproducts',async (req,res)=>{
  let product = await Product.find({});
  res.send(product);
})
// creation de schema pour les utilisateurs 
const Users=mongoose.model('Users',{
  nom:{
    type:String,
  },
  numero:{
    type:Number,
    unique:true,
    sparse: true
  },
  email:{
    type:String,
    unique:true
  },
  password:{
    type:String
  },
  cartData:{
    type:Object
  },
  date:{
    type:Date,
    default:Date.now,
  }
})
// creation point d ' accées pour la registrement des clients 
app.post('/signup',async (req,res)=>{
    
    let check=await Users.findOne({email:req.body.email});
    if(check){
      return res.status(400).json({success:false,errors:"utilisateur existe déja"})
    }
    let cart = {};
    for(let i =0;i<300;i++){
      cart[i]=0;
    }
    const user = new Users({
      nom:req.body.nom,
      numero:req.body.numero,
      email:req.body.email,
      password:req.body.password,
      cartData:cart,
    })

    await user.save();

    const data = {
        user:{
          id:user.id
        }
    }

    const token = jwt.sign(data,'secret_ecom');
    res.json({success:true,token})
})

// creation point d ' accés pour la connexion d'utilisateur
app.post('/login',async (req,res)=>{
  let user = await Users.findOne({email:req.body.email});
  if(user){
    const passCompare=req.body.password===user.password;
    if(passCompare){
      const data = {
        user:{
          id:user.id
        }
      }
      const token=jwt.sign(data,'secret_ecom');
      res.json({success:true,token});
    }
    else{
      res.json({success:false,errors:"Mot de passe erroné"});
    }
  }
  else{
    res.json({success:false,errors:"Email erroné"})
  }
})
// creation d point d accées POUR LES PRODUITS SPECIAUX
app.get('/popular',async (req,res)=>{
  let products=await Product.find({category:"iphone"});
  let popular = products.slice(0,4);
  
  res.send(popular);
})
//creation intermediaire d importation des utilisateur
const fetchuser=async (req,res,next)=>{
  const token=req.header('auth-token');
  if(!token){
    return res.status(401).send({errors:"Merci d'avoir authentifié"})
  }
  else
  {
    
    try{
      const data=jwt.verify(token,'secret_ecom');
      req.user=data.user;
      next();
    }
    catch(error)
    {
      return res.status(401).send({errors:"merci d'avoir athentifié"})
    }
  }
}
// creation de point d'accée pour les elements de  panier 
app.post('/addtocart',fetchuser,async (req,res)=>{
  let userData = await Users.findOne({_id:req.user.id});
  userData.cartData[req.body.itemId]+=1;
  await Users.findByIdAndUpdate({_id:req.user.id},{cartData:userData.cartData});
  res.send("Ajouté");
})
// creation point d'accée pour la suppression des elts de paniers
app.post('/removefromcart',fetchuser,async (req,res)=>{
  let userData = await Users.findOne({_id:req.user.id});
  if(userData.cartData[req.body.itemId]>0)
  {
    userData.cartData[req.body.itemId]-=1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData})
  }
})
app.post('/getcart',fetchuser,async (req,res)=>{
  let userData = await Users.findOne({_id:req.user.id});
  res.json(userData.cartData);
})




app.get('/orders', async (req, res) => {
  try {
    
    const users = await Users.find({});

    
    const products = await Product.find({});

    
    const orders = users.map(user => {
      const userCartItems = [];

     
      for (const [itemId, qty] of Object.entries(user.cartData)) {
        if (qty > 0) {
          const product = products.find(p => p.id == itemId);
          if (product) {
            userCartItems.push({
              name: product.model,
              quantity: qty,
              price: product.price
            });
          }
        }
      }

      return {
        clientName: user.nom,
        phone: user.numero,
        products: userCartItems
      };
    });

    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).send({ success: false, error: "Erreur serveur" });
  }
});
