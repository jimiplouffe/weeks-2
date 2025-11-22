import React from 'react';
import { motion } from 'framer-motion';

const Partners: React.FC = () => {
  return (
    <section className="py-20 bg-brand-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-brand-800 font-bold tracking-widest uppercase text-sm opacity-70">Our Trusted Partners</p>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center items-center"
        >
          <img 
            src="https://www.weeksfood.com/assets/img/img-vendors-03-bg-wht.png" 
            alt="Weeks Food Corp Partners" 
            className="max-w-full h-auto mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity duration-500"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;