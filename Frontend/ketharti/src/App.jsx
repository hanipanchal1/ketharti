import { Route, Routes } from "react-router-dom";
import '@fontsource/marcellus/latin-400.css'
import '@fontsource-variable/hanken-grotesk/wght.css'
import 'lenis/dist/lenis.css'
import './kv-chrome.css'
import SmoothScroll from './components/SmoothScroll.jsx'
import Home from './Pages/Home'
import Product from './Pages/Product';
import Gallery from './Pages/Gallery';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Creatificate from './Pages/Creatificate';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  return (
    <div>
      <SmoothScroll />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/product' element={<Product/>}/>
        <Route path='/products' element={<Product/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/creatificate' element={<Creatificate/>}/>
        <Route path='/certificates' element={<Creatificate/>}/>
      </Routes>
      <Footer />
    </div>
  )
}

export default App