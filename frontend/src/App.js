
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Pages/Home';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import Contact from './Pages/Contact';
import Footer from './Components/Footer/Footer';
import ShopCategorie from './Pages/ShopCategorie';
import About from './Pages/About';
function App() {
  return (
    <div >
      
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/iphone' element={<ShopCategorie category="iphone" />}/>
          <Route path='/samsung' element={<ShopCategorie category="samsung" />}/>
          <Route path='/autre' element={<ShopCategorie category="autre" />}/>
          <Route path='/product' element={<Product/>} >
              <Route path=':productId' element={<Product/>}/>
          </Route>
          <Route path='/cart' element={<Cart/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/login' element={<LoginSignup/>} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
