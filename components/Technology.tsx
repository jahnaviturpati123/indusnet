import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TECH_TABS } from '../constants';
import { ChevronRight } from 'lucide-react';

const Technology: React.FC = () => {
  const [activeTab, setActiveTab] = useState(TECH_TABS[0]);

  return (
    <section id="technology" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900"
          >
            Technologies We Use
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 mt-4 max-w-2xl mx-auto"
          >
            We leverage the latest frameworks and tools to build robust, scalable, and future-proof solutions.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start max-w-6xl mx-auto">
          {/* Tabs List */}
          <div className="w-full lg:w-1/3 flex flex-col gap-4">
            {TECH_TABS.map((tab, index) => (
              <motion.button
                key={tab.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setActiveTab(tab)}
                className={`text-left px-8 py-6 rounded-xl transition-all duration-300 flex items-center justify-between group ${
                  activeTab.id === tab.id 
                    ? 'bg-white shadow-xl border-l-4 border-primary-600' 
                    : 'bg-transparent hover:bg-white/50 text-gray-600'
                }`}
              >
                <div className="flex items-center gap-4">
                   <span className={`text-sm font-bold tracking-widest uppercase ${activeTab.id === tab.id ? 'text-primary-600' : 'text-gray-400'}`}>
                     0{index + 1}.
                   </span>
                   <span className={`font-bold text-lg ${activeTab.id === tab.id ? 'text-gray-900' : 'text-gray-600'}`}>
                     {tab.title}
                   </span>
                </div>
                {activeTab.id === tab.id && (
                    <ChevronRight className="text-primary-600" size={20} />
                )}
              </motion.button>
            ))}
          </div>

          {/* Content Area */}
          <div className="w-full lg:w-2/3 min-h-[400px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-secondary-900 rounded-3xl overflow-hidden shadow-2xl text-white h-full flex flex-col md:flex-row relative"
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img src={activeTab.image} alt={activeTab.title} className="w-full h-full object-cover opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-r from-secondary-900 via-secondary-900/90 to-transparent"></div>
                </div>

                <div className="relative z-10 p-10 md:p-14 flex flex-col justify-center h-full">
                    <div className="mb-6 inline-block">
                        <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            Selected Tech
                        </span>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                        {activeTab.title}
                    </h3>
                    <div className="w-20 h-1 bg-primary-600 mb-8"></div>
                    <p className="text-gray-300 text-lg leading-relaxed max-w-lg">
                        {activeTab.description}
                    </p>
                    <button className="mt-10 bg-white text-secondary-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition self-start">
                        Learn More
                    </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;