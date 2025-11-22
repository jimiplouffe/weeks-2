import React from 'react';
import { CORE_VALUES } from '../constants';
import { motion } from 'framer-motion';

const Values: React.FC = () => {
  return (
    <section className="relative z-20 -mt-28 pb-24 px-6 pointer-events-none">
      <div className="container mx-auto pointer-events-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CORE_VALUES.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.7, ease: "easeOut" }}
              className="bg-white p-10 rounded-xl shadow-brand-hard border-t-[6px] border-brand-600 hover:-translate-y-3 hover:shadow-brand-hard-hover transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform translate-x-4 -translate-y-4">
                <value.icon size={120} className="text-brand-800" />
              </div>
              
              <div className="relative z-10 mb-8 w-16 h-16 bg-brand-50 rounded-xl flex items-center justify-center text-brand-700 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 shadow-sm">
                <value.icon size={32} strokeWidth={2} />
              </div>
              
              <h3 className="relative z-10 text-2xl font-bold text-brand-900 mb-4 group-hover:text-brand-600 transition-colors">{value.title}</h3>
              <p className="relative z-10 text-gray-600 leading-relaxed text-lg font-light">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;