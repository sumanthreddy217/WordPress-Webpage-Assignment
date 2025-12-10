import React from 'react'
import Header from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";

import Hero from "../components/sections/Home";
import Partners from '../components/sections/Partners';
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Industries from "../components/sections/Industries";
import Products from "../components/sections/Products";
import Training from "../components/sections/Training";
import CTA from '../components/sections/CTA';


const index = () => {
  return (
    <div className="min-h-screen">
      <Header />  {/* Navbar */}
      <main>
        <Hero /> {/* */}
        <Partners />  {/* */}
        <About /> {/* 100 */}
        <Services />   {/* 200 */}
        <Industries />  {/* 100 */}
        <Products />  {/* 200 */}
        <Training />  {/* 100 */}
        <CTA />  {/* */}
      </main>
      <Footer />
    </div>
  );
}

export default index
