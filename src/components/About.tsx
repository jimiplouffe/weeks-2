import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-28 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-600 rounded-full"></div>
              <span className="text-brand-700 font-bold uppercase tracking-[0.2em] text-sm">Who We Are</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-950 mb-8 leading-[1.15]">
              A Century of <br/>
              <span className="text-brand-800">Trust & Excellence</span>
            </h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light">
              <p>
                Located in <strong className="text-brand-900 font-semibold">Richmond, Michigan</strong>, Weeks Food Corp is a premier wholesale food distributor for many of the top-quality meats families enjoy daily. We proudly service the lower sections of Michigan and Northern Ohio, maintaining a logistical network built on reliability and speed.
              </p>
              <p>
                Our customers range from small deli markets to large corporate chains. Regardless of your company’s size, we treat each of our customers with the same respect, appreciation, and exceptional customer service. This philosophy has been the cornerstone of our success for over 100 years.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {['Family Owned Since 1914', 'Daily Delivery Service', 'Premium Quality Meats', 'Customized Solutions'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-brand-900 font-medium">
                  <CheckCircle2 className="text-brand-600 flex-shrink-0" size={22} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <button className="group flex items-center gap-3 text-brand-800 font-bold text-sm uppercase tracking-widest hover:text-brand-600 transition-colors">
                <span>Read Our Full History</span>
                <div className="w-8 h-[1px] bg-brand-800 group-hover:w-12 group-hover:bg-brand-600 transition-all duration-300"></div>
              </button>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
             {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 w-48 h-48 border-[3px] border-brand-100 rounded-2xl z-0"></div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-100 rounded-2xl z-0"></div>
            
            <div className="relative z-10 group">
              <div className="absolute inset-0 bg-brand-900/20 group-hover:bg-transparent transition-colors duration-500 rounded-2xl pointer-events-none"></div>
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2874&auto=format&fit=crop" 
                alt="Butcher selecting quality cuts" 
                className="w-full rounded-2xl shadow-brand-hard shadow-brand-900/15"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;