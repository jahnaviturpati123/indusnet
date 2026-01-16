import React from 'react';
import { Play } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-gray-900 text-white relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image/Video Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1000" 
                alt="About our agency" 
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary-600 hover:scale-110 transition-transform shadow-lg animate-pulse">
                  <Play fill="currentColor" className="ml-1" />
                </button>
              </div>
            </div>
            {/* Floating Experience Card */}
            <div className="absolute -bottom-10 -right-4 md:-right-10 bg-white text-gray-900 p-6 rounded-xl shadow-xl max-w-xs">
              <div className="flex items-center gap-4">
                 <div className="text-4xl font-bold text-primary-600">20+</div>
                 <div className="text-sm font-semibold leading-tight">Years Operating in <br/> Fort Myers, Florida</div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            <span className="text-primary-400 font-bold tracking-wider uppercase">About Us</span>
            <h2 className="text-4xl font-bold leading-tight">Don't worry about IT again. Focus on your business.</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Indus Network delivers business-focused web results. Whether you’re starting from scratch with a new website or looking for a makeover to drive better results.
            </p>
            <p className="text-gray-400">
              We provide specialist writers, graphic designers, web analysts, and project managers for your online project – turning your goals into reality.
            </p>
            
            <button className="mt-8 px-8 py-3 border border-white/20 text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors">
              Learn More About Us
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;