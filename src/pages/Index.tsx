import React from 'react';
import Hero from '../components/portfolio/Hero';
import About from '../components/portfolio/About';
import Experience from '../components/portfolio/Experience';
import Projects from '../components/portfolio/Projects';
import Cinematography from '../components/portfolio/Cinematography';
import Contact from '../components/portfolio/Contact';
import Navigation from '../components/portfolio/Navigation';
import WhatsAppButton from '../components/portfolio/WhatsAppButton';
import { Toaster } from '@/components/ui/toaster';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <Navigation />
      <WhatsAppButton />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Cinematography />
      <Contact />
      <Toaster />
    </div>
  );
};

export default Index;
