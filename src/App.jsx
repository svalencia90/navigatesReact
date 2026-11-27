//import React from 'react'

import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";

const App = () => {
  return (
    <>
      <Navbar/>

      <Routes>

        <Route path="/" element={<Home/>}/>

        <Route path="/contact" element={<Contact/>}/>


      </Routes>

      <Footer/>
    </>
  );
};

export default App;
