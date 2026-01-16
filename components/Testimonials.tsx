import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../constants';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="bg-secondary-900 rounded-3xl p-8 md:p-20 relative overflow-hidden shadow-2xl">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600 rounded-full filter blur-3xl opacity-20 -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl opacity-10 -ml-16 -mb-16"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-white">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                  <span className="text-primary-400 font-bold uppercase tracking-widest text-sm">Testimonials</span>
                  <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">Customers Experience</h2>
                  <div className="flex gap-1 mb-8">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={24} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
              </motion.div>
              
              <div className="flex gap-4 mt-8">
                <button 
                  onClick={prevTestimonial}
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-secondary-900 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button 
                  onClick={nextTestimonial}
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-secondary-900 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>

            {/* Right Card Slider */}
            <div className="relative min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl p-8 md:p-10 shadow-lg relative"
                >
                  <div className="absolute -top-6 -left-6 bg-primary-600 rounded-full p-4 shadow-lg text-white">
                    <Quote size={24} fill="currentColor" />
                  </div>
                  
                  <p className="text-gray-600 text-lg leading-relaxed italic mb-8">
                    "{TESTIMONIALS_DATA[currentIndex].content}"
                  </p>

                  <div className="flex items-center gap-4">
                    <img 
                      src={TESTIMONIALS_DATA[currentIndex].image} 
                      alt={TESTIMONIALS_DATA[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary-100"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{TESTIMONIALS_DATA[currentIndex].name}</h4>
                      <p className="text-primary-600 text-sm font-medium">{TESTIMONIALS_DATA[currentIndex].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              
              {/* Pagination Dots */}
              <div className="flex justify-center gap-2 mt-8 lg:hidden">
                 {TESTIMONIALS_DATA.map((_, idx) => (
                   <button 
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${currentIndex === idx ? 'w-8 bg-white' : 'bg-white/30'}`}
                   />
                 ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;