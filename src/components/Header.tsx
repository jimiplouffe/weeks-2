import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-gray-100' 
          : 'bg-transparent py-6 border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo Container */}
        <a href="#" className="relative z-50 block group">
          <div className="transition-transform duration-500 origin-left">
            <img 
              src="https://www.weeksfood.com/assets/img/weeks-food-logo-01.png" 
              alt="Weeks Food Corp" 
              className={`w-auto transition-all duration-500 ${
                isScrolled ? 'h-10' : 'h-14 md:h-16'
              }`} 
            />
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {NAV_LINKS.map((link) => (
            <div 
              key={link.name} 
              className="relative group py-2"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => link.dropdown && setActiveDropdown(null)}
            >
              <a
                href={link.href}
                className={`text-sm font-bold uppercase tracking-[0.15em] transition-colors relative flex items-center gap-1 ${
                  isScrolled ? 'text-brand-950 hover:text-brand-600' : 'text-white hover:text-brand-200 shadow-black drop-shadow-md'
                }`}
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />}
                
                {/* Animated Underline */}
                <span className={`absolute -bottom-2 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full ${
                   isScrolled ? 'bg-brand-600' : 'bg-brand-400'
                }`}></span>
              </a>

              {/* Dropdown Menu */}
              {link.dropdown && (
                <AnimatePresence>
                  {activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full pt-4 w-64"
                    >
                      <div className="bg-white shadow-brand-hard rounded-sm border-t-4 border-brand-600 overflow-hidden py-2">
                        {link.dropdown.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            className="block px-6 py-3 text-gray-600 hover:bg-brand-50 hover:text-brand-800 font-medium text-sm transition-colors border-l-4 border-transparent hover:border-brand-600"
                          >
                            {item.name}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
          <a
            href="#contact"
            className={`flex items-center gap-2 px-6 py-2.5 rounded-sm text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-lg transform hover:-translate-y-0.5 ${
              isScrolled 
                ? 'bg-brand-800 text-white hover:bg-brand-900 hover:shadow-brand-hard-sm' 
                : 'bg-white text-brand-800 hover:bg-brand-50'
            }`}
          >
            <Phone size={16} className={isScrolled ? "animate-pulse" : ""} />
            <span>Get a Quote</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden relative z-50 p-2 rounded-full transition-colors ${
            isScrolled || isMobileMenuOpen ? 'text-brand-900 bg-gray-100' : 'text-white bg-brand-900/30 backdrop-blur-md'
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-white z-40 flex flex-col pt-24 px-8 shadow-2xl overflow-y-auto"
          >
            <div className="flex flex-col space-y-6">
              {NAV_LINKS.map((link) => (
                <div key={link.name}>
                  <a
                    href={link.href}
                    className="block text-brand-950 text-2xl font-serif font-bold border-b border-gray-100 pb-3 hover:text-brand-600 transition-colors"
                    onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                  {link.dropdown && (
                    <div className="pl-4 mt-3 space-y-3 border-l-2 border-brand-200 ml-1">
                      {link.dropdown.map(sub => (
                        <a 
                          key={sub.name} 
                          href={sub.href} 
                          className="block text-gray-600 text-lg hover:text-brand-600 font-medium"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a
                href="#contact"
                className="bg-brand-800 text-white text-center py-4 rounded-sm font-bold text-xl uppercase tracking-widest shadow-brand-hard-sm mt-8 active:scale-95 transition-transform"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;