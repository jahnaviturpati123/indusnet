import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-white pt-20 pb-10" id="contact">
      <div className="container mx-auto px-4">
        
        {/* Newsletter Section */}
        <div id="newsletter" className="bg-primary-600 rounded-2xl p-10 md:p-16 mb-20 relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-2">Join Our Mailing List</h3>
              <p className="text-blue-100">Receive news and updates directly in your inbox.</p>
            </div>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-secondary-900 px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition">
                Sign Up
              </button>
            </form>
          </div>
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
        </div>

        <div className="grid md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
             <div className="font-bold text-2xl tracking-tighter mb-6">
                <span className="text-white">INDUS</span>
                <span className="text-primary-500">NETWORK</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Indus Network delivers business-focused web results. We help turn your internet marketing goals into reality.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Essentials */}
          <div>
            <h4 className="text-lg font-bold mb-6">Essentials</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition">Our Services</a></li>
              <li><a href="#technology" className="hover:text-white transition">Technologies</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1 md:col-span-2">
             <h4 className="text-lg font-bold mb-6">Get In Touch</h4>
             <div className="grid sm:grid-cols-2 gap-8">
               <div>
                 <h6 className="text-gray-500 text-xs uppercase font-bold mb-2">Location</h6>
                 <p className="text-gray-300">3515 Edison Ave. Fort Myers, #A1, FLORIDA - 33916</p>
               </div>
               <div>
                 <h6 className="text-gray-500 text-xs uppercase font-bold mb-2">Contact</h6>
                 <p className="text-gray-300 block mb-1">+1 239-295-5089</p>
                 <p className="text-gray-300">mail@indusnetwork.org</p>
               </div>
             </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Indus Network. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;