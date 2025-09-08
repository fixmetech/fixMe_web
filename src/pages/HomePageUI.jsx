import React from 'react';
import Header from '../components/home/Header';
import Footer from '../components/home/Footer';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import EmergencySteps from '../components/home/EmergencySteps';
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';
import JoinTeam from '../components/home/JoinTeam';
import MapSection from '../components/home/MapSection';

const HomePageUI = () => {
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
      <Footer />
    </div>
  );
};

export default HomePageUI;
