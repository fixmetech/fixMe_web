import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import AboutPage from '../components/AboutUs';
import ContactPage from '../components/ContactUs';
import Scrolling from '../components/ScrollingTab';

const HomePage = () => {
  return (
    <>
      <Header />
      <main className=" px-0 py-0">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/home" element={<Hero />} />
          <Route path="/about" element={<AboutPage/>} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Scrolling/>
      <Footer />
    </>
  );
};

export default HomePage;
