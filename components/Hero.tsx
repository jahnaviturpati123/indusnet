import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import ContactModal from './ContactModal';

const Hero: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gray-50">
      
      {/* Background Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
              Premium Web Agency in Florida
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              Skilled IT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Professionals
              </span>
            </h1>
            <p className="text-xl text-gray-600 mt-6 max-w-lg">
              We make sure your website reflects your brand online professionally, ensuring it becomes a vital part of your sales pipeline.
            </p>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button 
              onClick={() => setIsContactModalOpen(true)}
              className="px-8 py-4 bg-secondary-900 text-white rounded-lg font-bold hover:bg-gray-800 transition shadow-xl flex items-center justify-center gap-2 group"
            >
              Start Project
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={scrollToServices}
              className="px-8 py-4 bg-white text-secondary-900 border border-gray-200 rounded-lg font-bold hover:bg-gray-50 transition flex items-center justify-center"
            >
              View Portfolio
            </button>
          </motion.div>

          <div className="pt-8 flex gap-6 text-sm text-gray-500 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-500" /> Free Consultation
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-500" /> 24/7 Support
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
              alt="Team collaboration" 
              className="w-full h-auto object-cover"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600 rounded-2xl -z-10 opacity-20"></div>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-600 rounded-full -z-10 opacity-20"></div>
        </motion.div>

      </div>

      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </section>
  );
};

export default Hero;