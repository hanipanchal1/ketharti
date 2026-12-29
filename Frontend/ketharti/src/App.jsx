import { Outlet, Route, Routes } from "react-router-dom";
import '@fontsource/marcellus/latin-400.css'
import '@fontsource-variable/hanken-grotesk/wght.css'
import '@fontsource/poppins/700.css'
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
import Error from "./Pages/Error.jsx";
import Register from "./Pages/Register.jsx";
import Login from "./Pages/Login.jsx";
import ForgotPass from "./Pages/ForgotPass.jsx";
import Blog from "./Pages/Blog.jsx";
import DetailBlog from "./Pages/DetailBlog.jsx";

const MainLayout = () => (
  <>
    <Header />
    <Outlet />
    <Footer />
  </>
);

const App = () => {
  return (
    <div>
      <SmoothScroll />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/products" element={<Product />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/creatificate" element={<Creatificate />} />
          <Route path="/certificates" element={<Creatificate />} />
          <Route path='/blog' element={<Blog/>}/>
          <Route path="/blog/detail/:slug" element={<DetailBlog />} />
          <Route path="/blog/detail" element={<DetailBlog />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPass />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
};

export default App;
