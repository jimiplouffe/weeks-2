import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-brand-900 text-white overflow-hidden relative">
      
      {/* Top Wave Separator for smooth transition from Partners/Products (assumes previous section is brand-50 from Partners) */}
      <div className="absolute top-[-2px] left-0 w-full overflow-hidden leading-[0] scale-x-[-1] z-20">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-brand-50"></path>
        </svg>
      </div>

      {/* Background Gradient & Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-800 to-brand-950"></div>
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="container mx-auto px-6 relative z-10 pt-12">
        <div className="flex flex-col items-center mb-16">
          <div className="p-5 bg-brand-700/30 backdrop-blur-md rounded-full mb-8 shadow-inner border border-brand-600/30">
             <Quote size={32} className="text-brand-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-4">Trusted by the Best</h2>
          <div className="w-20 h-1 bg-brand-600 rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto relative min-h-[350px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-center px-4 md:px-12"
            >
              <p className="text-2xl md:text-4xl font-serif leading-relaxed mb-12 text-white/95 drop-shadow-lg">
                "{TESTIMONIALS[activeIndex].text}"
              </p>
              <div className="flex flex-col items-center">
                <h4 className="font-bold text-lg uppercase tracking-wider mb-2 text-brand-200">{TESTIMONIALS[activeIndex].author}</h4>
                <p className="text-white/60 font-medium text-sm tracking-wide border-t border-white/10 pt-2">{TESTIMONIALS[activeIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Side Controls */}
          <button 
            onClick={prev} 
            className="absolute left-0 top-1/2 -translate-y-1/2 p-4 rounded-full text-brand-400 border border-brand-700 hover:bg-brand-800 hover:text-white transition-all hidden lg:flex hover:scale-110 hover:shadow-brand-hard"
          >
            <ChevronLeft size={32} />
          </button>
          <button 
            onClick={next} 
            className="absolute right-0 top-1/2 -translate-y-1/2 p-4 rounded-full text-brand-400 border border-brand-700 hover:bg-brand-800 hover:text-white transition-all hidden lg:flex hover:scale-110 hover:shadow-brand-hard"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-4 mt-12">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  idx === activeIndex ? 'w-12 bg-brand-500 shadow-[0_0_10px_rgba(91,192,222,0.5)]' : 'w-2 bg-brand-800 hover:bg-brand-600'
                }`}
              />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;