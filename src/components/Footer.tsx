import React from 'react';
import { NAV_LINKS } from '../constants';
import { Facebook, Linkedin, Instagram, ChefHat } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-950 text-brand-100/80 py-20 border-t-[6px] border-brand-700 relative overflow-hidden">
      {/* Watermark Icon */}
      <div className="absolute -bottom-10 -right-10 text-white opacity-[0.03] pointer-events-none transform -rotate-12">
        <ChefHat size={300} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 space-y-6">
             <div className="block w-48">
                <img 
                    src="https://www.weeksfood.com/assets/img/weeks-food-logo-01.png" 
                    alt="Weeks Food Corp" 
                    className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity"
                />
             </div>
            <p className="text-base leading-loose font-light">
              Wholesale food distribution since 1914. Delivering quality beef, pork, poultry and seafood across Michigan and Ohio.
            </p>
            <div className="flex gap-4">
                <a href="#" className="p-2 bg-brand-900 hover:bg-brand-600 hover:text-white transition-all rounded-sm"><Facebook size={18} /></a>
                <a href="#" className="p-2 bg-brand-900 hover:bg-brand-600 hover:text-white transition-all rounded-sm"><Linkedin size={18} /></a>
                <a href="#" className="p-2 bg-brand-900 hover:bg-brand-600 hover:text-white transition-all rounded-sm"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Company</h3>
            <ul className="space-y-4 text-base">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-brand-400 transition-colors block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Products</h3>
            <ul className="space-y-4 text-base">
              <li><a href="#" className="hover:text-brand-400 transition-colors block">Beef Programs</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors block">Fresh Pork</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors block">Poultry</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors block">Seafood</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors block">Logistics & Distribution</a></li>
            </ul>
          </div>

          {/* Contact Small */}
          <div>
             <h3 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Contact Info</h3>
             <address className="not-italic text-base space-y-4">
               <p className="leading-relaxed">
                 <span className="block text-brand-400 text-sm uppercase mb-1 font-bold">Headquarters</span>
                 36901 Division Road<br/>Richmond, MI 48062
               </p>
               <p>
                <span className="block text-brand-400 text-sm uppercase mb-1 font-bold">Email</span>
                 <a href="mailto:jobs@weeksfood.com" className="hover:text-white transition-colors">jobs@weeksfood.com</a>
               </p>
               <p>
                <span className="block text-brand-400 text-sm uppercase mb-1 font-bold">Phone</span>
                 <a href="tel:5867273535" className="hover:text-white transition-colors">(586) 727-3535</a>
               </p>
             </address>
          </div>
        </div>

        <div className="border-t border-brand-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-200/60">
          <p>&copy; {new Date().getFullYear()} Weeks Food Corp. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;