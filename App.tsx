import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Technology from './components/Technology';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-primary-100 selection:text-primary-900">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Technology />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;