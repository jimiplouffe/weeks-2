import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ShieldCheck } from 'lucide-react';

const CustomService: React.FC = () => {
  return (
    <section className="py-20 bg-brand-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
           {/* Image Side */}
           <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="lg:w-1/2"
           >
              <div className="relative group">
                <div className="absolute inset-0 bg-brand-600 rounded-2xl transform translate-x-3 translate-y-3"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-brand-hard border-4 border-white">
                    <img
                    src="https://www.weeksfood.com/assets/img/img-product-franchises.jpg"
                    alt="Customized Food Service Distribution truck fleet"
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Overlay sheen */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/20 to-transparent pointer-events-none"></div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-brand-hard-sm border border-brand-100 flex items-center gap-3 z-10 max-w-[200px]">
                    <div className="bg-brand-100 p-2 rounded-full text-brand-600">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-brand-950 font-bold leading-tight text-sm">6 Days a Week Delivery</p>
                    </div>
                </div>
              </div>
           </motion.div>

           {/* Content Side */}
           <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="lg:w-1/2"
           >
              <span className="text-brand-600 font-bold tracking-[0.25em] uppercase text-sm block mb-4">Franchise & Chain Solutions</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-950 mb-8 leading-tight">
                Customized Food Service <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-700 to-brand-500">Distribution</span>
              </h2>
              
              <div className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
                <p>
                  We have built great relationships with both Corporate and Individual Franchises. We have earned and maintained the trust of our Franchisee customers by providing the required <strong className="text-brand-800 font-semibold">high quality of product</strong> AND upholding a strong focus on <strong className="text-brand-800 font-semibold">food safety</strong>.
                </p>
                
                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-brand-500 my-8">
                    <p className="mb-4">
                        <span className="font-bold text-brand-800">KFC®</span>, <span className="font-bold text-brand-800">Church's Chicken®</span>, and <span className="font-bold text-brand-800">Popeye's Louisiana Kitchen®</span> are customers that take advantage of our flexible delivery schedules.
                    </p>
                    <div className="flex items-center gap-2 text-sm font-medium text-brand-600 uppercase tracking-wider">
                        <ShieldCheck size={18} />
                        <span>Trusted Franchise Partner</span>
                    </div>
                </div>

                <blockquote className="text-xl font-serif italic text-brand-900/80">
                  "Our STANDARD is to deliver the right product - to the right location - at the right time, every time."
                </blockquote>
              </div>

              <div className="mt-10">
                <a href="#contact" className="inline-flex items-center gap-2 text-brand-700 font-bold uppercase tracking-widest hover:text-brand-500 transition-colors border-b-2 border-brand-200 hover:border-brand-500 pb-1">
                    Learn about our logistics
                    <CheckCircle2 size={18} />
                </a>
              </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomService;