import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';

const FloatingContact: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="mb-4 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden w-[340px] md:w-[380px]"
          >
            {/* Header */}
            <div className="bg-brand-950 p-4 flex justify-between items-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-950 to-brand-900"></div>
                <div className="relative z-10">
                    <h3 className="text-white font-bold text-lg">Contact Us</h3>
                    <p className="text-brand-200 text-xs">We'll get back to you shortly.</p>
                </div>
                {/* Weeks Logo Top Right Link */}
                <a href="#home" className="relative z-10 bg-white p-1.5 rounded-lg shadow-md">
                    <img 
                        src="https://www.weeksfood.com/assets/img/weeks-food-logo-01.png" 
                        alt="Weeks Food" 
                        className="h-6 w-auto"
                    />
                </a>
            </div>

            {/* Form */}
            <div className="p-6">
              <form className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-all placeholder-gray-400" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Company</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-all placeholder-gray-400" placeholder="Business Name" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone</label>
                        <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-all placeholder-gray-400" placeholder="(555) 000-0000" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
                        <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-all placeholder-gray-400" placeholder="you@example.com" />
                    </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Comments</label>
                  <textarea rows={3} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-all resize-none placeholder-gray-400" placeholder="How can we help?"></textarea>
                </div>
                <button type="button" className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl shadow-brand-hard-sm hover:shadow-brand-hard-hover hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group">
                  <span>Submit Request</span>
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-[0_10px_30px_rgba(0,42,77,0.5)] transition-all duration-300 transform hover:scale-110 ${
            isOpen ? 'bg-white text-gray-600 rotate-90' : 'bg-brand-600 text-white animate-pulse-glow'
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </button>
    </div>
  );
};

export default FloatingContact;