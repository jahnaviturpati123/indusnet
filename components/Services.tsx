import React, { useState } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { SERVICES_DATA } from '../constants';
import { X, ChevronDown, CheckCircle } from 'lucide-react';
import { ServiceItem } from '../types';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  hover: { 
    y: -15, 
    scale: 1.02,
    transition: { duration: 0.3, ease: "easeOut" }
  }
};

const iconVariants: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
  hover: { 
    scale: 1.1,
    rotate: 12,
    y: -5,
    transition: { 
      type: "spring",
      stiffness: 300,
      damping: 10
    }
  }
};

const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } }
};

const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.3 } }
};

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      
      {/* Background Blobs for Atmosphere */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary-600 font-bold tracking-widest uppercase text-xs mb-2 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
              We specialize in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Digital Growth</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Tailored digital solutions for Fort Myers businesses. Click on a service to learn more about our process and how we can help.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover="hover"
              onClick={() => setSelectedService(service)}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-blue-900/10 border border-gray-100 transition-shadow duration-300 cursor-pointer"
            >
              {/* Card Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-3xl transition-opacity opacity-100 group-hover:opacity-0"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white opacity-0 group-hover:opacity-100 rounded-3xl transition-all duration-500"></div>

              <div className="relative z-10">
                <motion.div 
                    variants={iconVariants}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 shadow-md ${service.color}`}
                >
                  <service.icon size={32} strokeWidth={1.5} />
                </motion.div>
                
                <div className="absolute top-0 right-0 font-black text-6xl text-gray-100 -z-10 select-none group-hover:text-blue-100/50 transition-colors duration-500">
                  0{service.id}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-6 group-hover:text-gray-600">
                  {service.shortDescription}
                </p>

                {/* Animated Bottom Bar */}
                <div className="h-1.5 w-12 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-500 w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setSelectedService(null)}
            />

            {/* Modal Content */}
            <motion.div
              className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Header */}
              <div className="p-8 pb-4 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
                <div className="flex items-center gap-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-md ${selectedService.color}`}>
                    <selectedService.icon size={32} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">{selectedService.title}</h3>
                    <p className="text-primary-600 font-medium">Detailed Overview</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="p-2 rounded-full hover:bg-gray-200 text-gray-500 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                
                {/* Description */}
                <div className="mb-12">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">About this Service</h4>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {selectedService.longDescription}
                  </p>
                </div>

                {/* Features */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                  {selectedService.features.map((feature, idx) => (
                    <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      {feature.icon && (
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary-600 shadow-sm mb-4">
                          <feature.icon size={20} />
                        </div>
                      )}
                      <h5 className="font-bold text-gray-900 mb-2">{feature.title}</h5>
                      <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  ))}
                </div>

                {/* Process */}
                <div className="mb-12">
                  <h4 className="text-xl font-bold text-gray-900 mb-8">How We Work</h4>
                  <div className="grid md:grid-cols-4 gap-6">
                    {selectedService.process.map((step, idx) => (
                      <div key={idx} className="relative">
                        <div className="flex items-center mb-4">
                          <div className="w-10 h-10 rounded-full bg-secondary-900 text-white flex items-center justify-center font-bold text-lg z-10 shadow-lg">
                            {step.step}
                          </div>
                          {idx < selectedService.process.length - 1 && (
                            <div className="h-1 bg-gray-200 flex-1 ml-2 rounded-full"></div>
                          )}
                        </div>
                        <h5 className="font-bold text-gray-900 mb-2">{step.title}</h5>
                        <p className="text-xs text-gray-600 leading-relaxed">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs */}
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h4>
                  <div className="space-y-4">
                    {selectedService.faqs.map((faq, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
                        <button 
                          onClick={() => toggleFAQ(idx)}
                          className="w-full flex items-center justify-between p-5 bg-white hover:bg-gray-50 transition-colors text-left"
                        >
                          <span className="font-semibold text-gray-900">{faq.question}</span>
                          <ChevronDown 
                            className={`transform transition-transform duration-300 ${activeFAQ === idx ? 'rotate-180 text-primary-600' : 'text-gray-400'}`} 
                            size={20} 
                          />
                        </button>
                        <AnimatePresence>
                          {activeFAQ === idx && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-5 pt-0 bg-white text-gray-600 leading-relaxed border-t border-gray-100">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
              
              {/* Footer CTA */}
              <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end">
                <button 
                  onClick={() => {
                    setSelectedService(null);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition shadow-lg shadow-primary-500/30"
                >
                  Get Started with {selectedService.title}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;