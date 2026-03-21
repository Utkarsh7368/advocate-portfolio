import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle click outside to close mobile menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Practice Areas', href: '#practice' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-[100] transition-colors duration-500 py-4 ${
        isScrolled 
          ? 'bg-[#050B14]/85 backdrop-blur-2xl border-b border-legalGold/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-20 flex justify-between items-center h-full">
        
        {/* Premium Legal Logo */}
        <div className="flex items-center gap-4 cursor-pointer group">
          <div className="relative w-12 h-12 flex items-center justify-center rounded-full overflow-hidden border border-legalGold/40 shadow-[0_0_15px_rgba(197,160,89,0.25)] group-hover:shadow-[0_0_22px_rgba(197,160,89,0.45)] transition-shadow duration-500">
             <img
               src="/images/advocate-logo.jpeg"
               alt="Advocate Kamlesh Kumar Gupta"
               className="w-full h-full object-cover rounded-full scale-105 group-hover:scale-110 transition-transform duration-500"
             />
          </div>
          <div className="flex flex-col justify-center">
            <span className={`font-playfair font-bold text-lg leading-tight tracking-wide transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-gray-100'}`}>
              Adv. Kamlesh Gupta
            </span>
            <span className="text-[10px] text-legalGold uppercase tracking-[0.2em] font-medium">Supreme Court of India</span>
          </div>
        </div>

        {/* Desktop Links (Modern minimal style) */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs text-gray-300 uppercase tracking-[0.15em] font-medium hover:text-legalGold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-legalGold transition-all duration-300 group-hover:w-full group-hover:left-0 shadow-[0_0_8px_rgba(197,160,89,0.8)]"></span>
            </a>
          ))}
          <a href="#contact" className="relative group px-6 py-2.5 bg-white/5 border border-white/10 hover:border-legalGold overflow-hidden transition-all duration-500 rounded-sm hover:shadow-[0_0_20px_rgba(197,160,89,0.2)]">
            <span className="absolute inset-0 bg-legalGold/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
            <span className="relative z-10 text-xs text-white uppercase tracking-[0.15em] font-semibold group-hover:text-legalGold transition-colors">
              Consult Now
            </span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden text-legalGold cursor-pointer bg-white/5 p-2 rounded-md border border-white/10" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>

      {/* Mobile Menu (Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-[100%] left-0 w-full bg-[#0A192F]/95 backdrop-blur-3xl border-b border-legalGold/20 shadow-2xl flex flex-col pt-4 pb-8 px-6 gap-6"
          >
            {navLinks.map((link, i) => (
               <motion.a 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0, transition: { delay: i * 0.1 } }}
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-white font-playfair text-xl border-b border-white/5 pb-3 flex items-center justify-between"
              >
                {link.name}
                <span className="text-legalGold text-sm">→</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
