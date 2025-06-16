import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import LiveChat from '../components/LiveChat';
import Coverage from '../components/Coverage';
import HowItWorks from '../components/HowItWorks';
import ServiceCategories from '../components/ServiceCategories';
import Testimonials from '../components/Testimonials';



const HomePage = () => {
  return (
    <div>
      <Header />
      <Hero/>
      <LiveChat/>
      <Coverage/>
      <HowItWorks/>
      <ServiceCategories/>
      <Testimonials/>
      <Footer />
    </div>
  );
};

export default HomePage;