import React from 'react'
import { Route, Routes } from "react-router-dom";
import Home from './Pages/Home'
import Product from './Pages/Product';
import Gallery from './Pages/Gallery';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Creatificate from './Pages/Creatificate';
import Nav from './componets/Nav';
import Footer from './componets/Footer';

const App = () => {
  return (
    <div>
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/product' element={<Product/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/creatificate' element={<Creatificate/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App