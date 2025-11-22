import React from 'react';
import { BLOG_POSTS } from '../constants';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';

const Blog: React.FC = () => {
  return (
    <section className="py-32 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand-600 font-bold tracking-[0.25em] uppercase text-sm block mb-4">Industry Insights</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-950">News & Market Updates</h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-brand-800 font-bold uppercase tracking-widest hover:text-brand-600 transition-colors pb-2 border-b border-brand-200 hover:border-brand-600">
            View All News <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group bg-white rounded-xl overflow-hidden shadow-brand-hard hover:shadow-brand-hard-hover transition-all duration-300 border border-gray-100"
            >
              <div className="h-60 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform scale-110 group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-brand-900/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-500 uppercase tracking-wider mb-4">
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-brand-950 mb-3 group-hover:text-brand-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed mb-6 font-light">
                  {post.excerpt}
                </p>
                <span className="text-brand-800 font-bold text-sm uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">
                  Read Article <ArrowRight size={16} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="mt-12 md:hidden text-center">
           <a href="#" className="inline-flex items-center gap-2 text-brand-800 font-bold uppercase tracking-widest hover:text-brand-600 transition-colors pb-2 border-b border-brand-200 hover:border-brand-600">
            View All News <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;