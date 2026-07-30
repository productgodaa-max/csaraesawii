import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Features from './components/Features';
import AboutCoach from './components/AboutCoach';
import Gallery from './components/Gallery';
import Benefits from './components/Benefits';
import Guarantee from './components/Guarantee';
import Testimonials from './components/Testimonials';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import DigitalProducts from './components/DigitalProducts';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isLoaded ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      className="w-full overflow-hidden bg-onyx-900"
    >
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <AboutCoach />
      <Gallery />
      <Benefits />
      <Guarantee />
      <Testimonials />
      <HowItWorks />
      <Pricing />
      <DigitalProducts />
      <FAQ />
      <CTA />
      <Footer />
    </motion.div>
  );
}
