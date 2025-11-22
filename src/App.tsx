import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Values from './components/Values';
import About from './components/About';
import Products from './components/Products';
import Partners from './components/Partners';
import CustomService from './components/CustomService';
import Testimonials from './components/Testimonials';
import Timeline from './components/Timeline';
import Team from './components/Team';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Values />
        <About />
        <Products />
        <Partners />
        <CustomService />
        <Testimonials />
        <Timeline />
        <Team />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default App;