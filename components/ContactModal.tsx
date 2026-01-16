import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2 } from 'lucide-react';
import { supabase } from '../supabaseClient';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('contacts')
        .insert([
          { 
            name: formData.name, 
            email: formData.email, 
            subject: formData.subject, 
            message: formData.message 
          }
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setTimeout(() => {
        onClose();
        setSubmitStatus('idle');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 2000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-y-auto py-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative bg-white w-full max-w-5xl rounded-lg shadow-2xl flex flex-col md:flex-row z-10 overflow-hidden"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-0 right-0 m-4 z-20 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
            >
              <X size={16} strokeWidth={3} />
            </button>

            {/* Left Side - Form */}
            <div className="w-full md:w-1/2 p-8 md:p-12 border-r border-gray-100">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Your Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full border border-gray-200 rounded p-3 text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all bg-white" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Your Email</label>
                  <div className="relative">
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full border border-gray-200 rounded p-3 text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all bg-white" 
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 pointer-events-none">
                      <Send size={16} />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Subject</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full border border-gray-200 rounded p-3 text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all bg-white" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Your Message (Optional)</label>
                  <textarea 
                    rows={5} 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full border border-gray-200 rounded p-3 text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all bg-white resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting || submitStatus === 'success'}
                  className={`w-full text-white font-bold py-3 rounded transition-colors uppercase tracking-wider text-sm shadow-md flex items-center justify-center gap-2 ${
                    submitStatus === 'success' 
                      ? 'bg-green-600 hover:bg-green-700' 
                      : submitStatus === 'error'
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-[#cb2027] hover:bg-[#a81a20]'
                  } ${isSubmitting ? 'opacity-80 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : submitStatus === 'success' ? (
                    'Submitted Successfully!'
                  ) : submitStatus === 'error' ? (
                    'Failed. Try Again.'
                  ) : (
                    'Submit'
                  )}
                </button>
              </form>
            </div>

            {/* Right Side - Info */}
            <div className="w-full md:w-1/2 p-8 md:p-12 bg-gray-50 flex flex-col justify-center">
               {/* Logo */}
               <div className="mb-8 flex items-center gap-2">
                 <div className="w-6 h-6 bg-[#1e1b4b] transform rotate-45 rounded-sm"></div>
                 <span className="text-xl font-bold tracking-tight">
                   <span className="text-[#1e1b4b]">indus</span> <span className="text-gray-400">network</span>
                 </span>
               </div>

               <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
                 <p>
                   Indus Network delivers business-focused web results. Whether you're starting from scratch with a new website and need a website designer; looking for a make-over or better results for your internet marketing effort;
                 </p>
                 <p>
                   need someone reliable who will keep your website looking fresh and up-to-date; or if you need a specialist writer, graphic designer, web analyst or project manager for your online project – a Technology Matters internet marketing consultant can help turn your goals into reality.
                 </p>
               </div>

               <div className="mt-8 mb-12">
                 <a href="#about" onClick={onClose} className="text-gray-800 font-bold text-xs uppercase tracking-widest hover:text-blue-600 transition-colors border-b-2 border-transparent hover:border-blue-600 pb-1">
                   Read More
                 </a>
               </div>

               <div className="mt-auto text-gray-500 text-sm">
                 &copy; {new Date().getFullYear()} Indus Network. All Rights Reserved.
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;