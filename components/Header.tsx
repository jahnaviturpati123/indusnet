import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 100; // Adjust for header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-secondary-900 text-white py-2 text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-6">
             <span className="flex items-center gap-2"><MapPinIcon /> Fort Myers, FL - 33916</span>
             <a href="mailto:mail@indusnetwork.org" className="flex items-center gap-2 hover:text-primary-500 transition"><Mail size={14} /> mail@indusnetwork.org</a>
          </div>
          <div className="flex items-center gap-4">
             <a href="tel:+12392955089" className="flex items-center gap-2 font-bold hover:text-primary-500 transition"><Phone size={14} /> +1 239-295-5089</a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="font-bold text-2xl tracking-tighter cursor-pointer">
            <span className="text-secondary-900">INDUS</span>
            <span className="text-primary-600">NETWORK</span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`font-medium text-sm uppercase tracking-wide transition-colors hover:text-primary-600 cursor-pointer ${isScrolled ? 'text-gray-800' : 'text-gray-800'}`}
              >
                {item.label}
              </a>
            ))}
            <button 
              onClick={(e) => scrollToSection(e, '#newsletter')}
              className="bg-primary-600 text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-primary-700 transition shadow-lg hover:shadow-primary-500/30"
            >
              Get Started
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-4 md:hidden flex flex-col gap-4 border-t">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
                onClick={(e) => scrollToSection(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <button 
              onClick={(e) => scrollToSection(e, '#newsletter')}
              className="bg-primary-600 text-white w-full py-3 rounded-full font-bold mt-2"
            >
              Get Started
            </button>
          </div>
        )}
      </header>
    </>
  );
};

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

export default Header;