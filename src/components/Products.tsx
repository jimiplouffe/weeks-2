import React from 'react';
import { PRODUCTS } from '../constants';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Products: React.FC = () => {
  return (
    <section id="products" className="py-32 bg-white relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="text-brand-600 font-bold tracking-[0.25em] uppercase text-sm block mb-5">Our Selection</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-950 mb-6">Premium Product Categories</h2>
          <div className="w-24 h-1.5 bg-brand-100 mx-auto rounded-full relative overflow-hidden">
            <div className="absolute inset-0 bg-brand-600 animate-dash" style={{ width: '50%' }}></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative h-[480px] overflow-hidden cursor-pointer shadow-brand-hard hover:shadow-brand-hard-hover rounded-2xl transition-all duration-500 bg-brand-950 transform hover:-translate-y-2"
            >
              {/* Background Image */}
              <div className="absolute inset-0 bg-gray-900">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-60"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-900/50 to-transparent opacity-90 group-hover:opacity-100 transition-all duration-500" />
                
                {/* Hover Color Overlay - Blue Tint */}
                <div className="absolute inset-0 bg-brand-900/80 opacity-0 group-hover:opacity-90 transition-opacity duration-500 mix-blend-hard-light" />
              </div>

              {/* Decorative Border on Hover */}
              <div className="absolute inset-5 border border-white/30 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100"></div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-[2px] w-8 bg-brand-600 group-hover:bg-white transition-colors"></div>
                    <span className="text-brand-400 group-hover:text-brand-200 font-bold uppercase text-xs tracking-widest block transition-colors">
                      {product.category}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-serif font-bold text-white mb-4 group-hover:text-white leading-tight">{product.name}</h3>
                  
                  <div className="h-0 overflow-hidden group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                     <p className="text-brand-100 text-sm leading-relaxed mb-6 font-light">
                      {product.description}
                    </p>
                     <div className="flex items-center text-white font-bold text-sm tracking-[0.15em] uppercase group/btn">
                      <span className="border-b-2 border-brand-600 group-hover/btn:border-white transition-all pb-1">View Products</span>
                      <ArrowRight size={16} className="ml-3 group-hover/btn:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Wave Separator Bottom - Rotated 180 to fill bottom */}
      <div className="absolute bottom-[-5px] left-0 w-full overflow-hidden leading-[0] rotate-180 z-20">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-brand-50"></path>
        </svg>
      </div>
    </section>
  );
};

export default Products;