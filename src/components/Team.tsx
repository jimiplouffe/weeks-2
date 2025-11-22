import React from 'react';
import { TEAM_MEMBERS } from '../constants';
import { motion } from 'framer-motion';

const Team: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      
      {/* Watermark Logo */}
      <div className="absolute right-0 top-0 w-[500px] h-auto opacity-[0.02] pointer-events-none transform translate-x-1/4 -translate-y-1/4 z-0">
         <img 
             src="https://www.weeksfood.com/assets/img/weeks-food-logo-01.png" 
             alt="Weeks Food Watermark" 
             className="w-full h-auto"
         />
      </div>

      {/* Decorative Top Right Element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-brand-100/40 to-transparent rounded-bl-full opacity-60 pointer-events-none z-0"></div>
      <div className="absolute top-12 right-12 opacity-20 pointer-events-none z-0 hidden md:block">
          <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
             <circle cx="50" cy="50" r="45" stroke="#0064b7" strokeWidth="1" strokeDasharray="8 8" />
             <circle cx="50" cy="50" r="30" stroke="#27a9f5" strokeWidth="2" />
          </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10 mb-16">
        <div className="max-w-4xl">
            <span className="text-brand-600 font-bold tracking-[0.25em] uppercase text-sm block mb-4">Our Dedicated Staff</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-950 mb-6">
                Family Owned & Operated <br/>
                <span className="text-brand-700">Since 1914</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-light max-w-3xl">
                At Weeks Food Corp, we are more than just a distributor; we are a family. 
                Our leadership team and dedicated staff work tirelessly to ensure that our 
                partners receive not only the best products but also the personal attention 
                that has defined our reputation for over a century.
            </p>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="relative w-full overflow-hidden py-10">
        {/* Fade Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-20 pointer-events-none"></div>

        {/* Track */}
        <div className="flex animate-marquee hover:[animation-play-state:paused] gap-8 w-max">
          {/* Render the list twice for seamless looping */}
          {[...TEAM_MEMBERS, ...TEAM_MEMBERS].map((member, index) => (
            <div 
                key={`${member.name}-${index}`} 
                className="w-[280px] flex-shrink-0 bg-white p-6 rounded-xl shadow-brand-hard border border-gray-100 hover:border-brand-200 hover:-translate-y-1 transition-all duration-300 group"
            >
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-brand-100 group-hover:border-brand-400 transition-colors bg-gray-200">
                    <img 
                        src={member.img} 
                        alt={member.name} 
                        className="w-full h-full object-cover object-top"
                    />
                </div>
                <div className="text-center">
                    <h4 className="text-xl font-bold text-brand-900 mb-1">{member.name}</h4>
                    <p className="text-sm text-brand-600 font-bold uppercase tracking-wide">{member.title}</p>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;