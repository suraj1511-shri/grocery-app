import React from 'react'
import Hero from '../Hero/Hero.jsx'
// import Navbar from '../Navbar/Navbar.jsx'
import Category from '../Category/Category.jsx'
import Value from '../Value/Value.jsx';
import Product from '../Products/Product.jsx';
import Discount from '../Discount/Discount.jsx';
import Process from '../Process/Process.jsx';
import Testimonial from '../Testimonial/Testimonial.jsx';
// import Footer from '../Footer/Footer.jsx';

const Home = () => {
  return (
    <div>
       {/* <Navbar /> */}
       <Hero />
       <Category />
       <Value /> 
       <Product />
       <Discount />
       <Process />
       <Testimonial />
       {/* <Footer /> */}

    </div>
  )
};

export default Home;
