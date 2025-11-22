import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-brand-950">
      {/* Background Image with Parallax & subtle pan */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 animate-slow-pan">
            <img
            src="https://www.arconational.com/wp-content/uploads/2025/10/arco-national-construction-design-build-weeks-foods-richmond-mi-featured-2.jpg"
            alt="Weeks Food Corp Distribution Facility"
            className="w-full h-full object-cover scale-110"
            />
        </div>
        {/* Enhanced Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/60 to-brand-900/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* Animated Logistics Overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
         <svg className="absolute w-full h-full top-0 left-0" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.path 
              d="M-10,50 Q25,45 50,50 T110,50" 
              fill="none" 
              stroke="url(#line-gradient)" 
              strokeWidth="0.15"
              strokeDasharray="1,4"
              animate={{ strokeDashoffset: [0, -100] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
             <motion.path 
              d="M-10,80 Q40,60 110,20" 
              fill="none" 
              stroke="url(#line-gradient)" 
              strokeWidth="0.15"
              strokeDasharray="1,4"
              animate={{ strokeDashoffset: [0, -100] }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            />
            <defs>
              <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor="#27a9f5" /> 
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
         </svg>
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 container mx-auto px-6 pt-24 md:pt-20"
      >
        <div className="max-w-5xl">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-4 mb-8"
            >
                <span className="h-[3px] w-12 md:w-16 bg-brand-600 shadow-[0_0_10px_rgba(39,169,245,0.6)] rounded-full"></span>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-1 rounded-full">
                  <p className="text-brand-100 font-bold tracking-[0.2em] uppercase text-xs md:text-sm shadow-black">
                      Est. 1914 &mdash; Richmond, MI
                  </p>
                </div>
            </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.05] mb-8 drop-shadow-2xl"
          >
            Delivering Quality <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-white to-brand-200 relative inline-block">
              Food Products
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="text-brand-100 text-lg md:text-2xl mb-12 max-w-2xl leading-relaxed font-light border-l-4 border-brand-600 pl-8"
          >
            For more than a century, Weeks Food has been committed to providing our customers
            with the best possible quality meats with exceptional customer service.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <a
              href="#products"
              className="group relative px-10 py-4 bg-brand-600 text-white font-bold text-lg rounded-xl shadow-brand-hard hover:shadow-brand-glow hover:bg-brand-500 hover:translate-y-[-2px] transition-all duration-300 flex items-center justify-center overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                Explore Products <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="#about"
              className="px-10 py-4 bg-transparent border-2 border-white/20 text-white font-bold text-lg rounded-xl hover:bg-white hover:text-brand-900 hover:border-white hover:-translate-y-[2px] transition-all flex items-center justify-center shadow-lg"
            >
              Learn About Us
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-600 to-transparent"></div>
      </motion.div>
    </div>
  );
};

export default Hero;