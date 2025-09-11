import React from 'react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import AboutPage from '../components/AboutUs';
import ContactPage from '../components/ContactUs';
import NotFoundPage from './NotFountPage';
import UnauthorizedPage from './UnauthorizedPage';
import Scrolling from '../components/ScrollingTab';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import EmergencySteps from '../components/home/EmergencySteps';
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';
import JoinTeam from '../components/home/JoinTeam';
import MapSection from '../components/home/MapSection';


const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <main>
        <HeroSection />
        <div id="services">
          <ServicesSection />
        </div>
        <EmergencySteps />
        <div id="features">
          <Features />
        </div>
        <div id="testimonials">
          <Testimonials />
        </div>
        <JoinTeam />
        <MapSection />
      </main>
      <Scrolling/>
      <Footer />
    </div>
  );
};

export default HomePage;
