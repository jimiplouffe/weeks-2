import React from 'react';
import { TIMELINE } from '../constants';
import { motion } from 'framer-motion';

const Timeline: React.FC = () => {
  return (
    <section className="py-32 bg-white overflow-hidden relative">
      
      {/* Watermark Logo */}
      <div className="absolute -left-24 top-1/3 w-[600px] h-[300px] pointer-events-none opacity-[0.03] rotate-[-15deg] z-0">
         <img 
             src="https://www.weeksfood.com/assets/img/weeks-food-logo-01.png" 
             alt="Weeks Food Watermark" 
             className="w-full h-auto filter grayscale"
         />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-brand-600 font-bold tracking-[0.25em] uppercase text-sm">Our History</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-950 mt-3">Growing Stronger Since 1914</h2>
        </div>

        <div className="relative max-w-5xl mx-auto px-4">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 md:-translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-24">
            {TIMELINE.map((item, index) => {
              const isEven = index % 2 === 0; // Right side on desktop
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center w-full ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Side */}
                  <div className={`md:w-1/2 pl-16 md:pl-0 w-full group ${
                    isEven ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'
                  }`}>
                    <div className="bg-white md:bg-transparent p-5 md:p-0 rounded-xl md:rounded-none shadow-brand-hard-sm md:shadow-none border md:border-none border-gray-100 relative z-10">
                      <span className="inline-block py-1.5 px-5 bg-brand-50 text-brand-800 font-bold text-sm font-sans border border-brand-100 rounded-full mb-4 shadow-sm">
                        {item.year}
                      </span>
                      <h3 className="text-2xl font-serif font-bold text-brand-900 mb-3 group-hover:text-brand-600 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className={`text-gray-600 text-lg font-light leading-relaxed max-w-md ${
                        isEven ? 'mr-auto' : 'ml-auto'
                      }`}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-5 h-5 bg-white border-[3px] border-brand-600 rounded-full z-10 shadow-[0_0_0_4px_white] group-hover:scale-150 transition-transform duration-300 flex items-center justify-center">
                      <div className="w-2 h-2 bg-brand-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  
                  {/* Empty Side for spacing on Desktop to maintain 50/50 split */}
                  <div className="hidden md:block md:w-1/2"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

       {/* Wave Separator Bottom */}
       <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-[0] rotate-180 z-20">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-gray-50"></path>
        </svg>
      </div>
    </section>
  );
};

export default Timeline;