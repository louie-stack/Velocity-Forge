import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SYSTEM', path: '/system' },
    { name: 'WORK', path: '/work' },
    { name: 'PACKAGES', path: '/packages' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 lg:px-12 h-20 flex items-center justify-between pointer-events-none">
      <Link to="/" className="pointer-events-auto">
        <motion.div 
          className="font-sync font-black text-2xl tracking-tighter flex items-center gap-2 group"
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-2 h-8 bg-red-600 group-hover:bg-cyan-400 transition-colors duration-300" />
          <span className="text-white">VF</span>
        </motion.div>
      </Link>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden pointer-events-auto p-2 bg-white text-black"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Desktop Links */}
      <div className="hidden lg:flex items-center gap-12 pointer-events-auto">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`font-sync text-xs font-bold tracking-widest transition-all duration-300 relative group
              ${location.pathname === link.path ? 'text-red-600' : 'text-white/60 hover:text-white'}`}
          >
            {link.name}
            <motion.div 
              className="absolute -bottom-2 left-0 w-0 h-0.5 bg-red-600"
              initial={false}
              animate={{ width: location.pathname === link.path ? '100%' : '0%' }}
              transition={{ duration: 0.3 }}
            />
          </Link>
        ))}
        <Link 
          to="/contact" 
          className="cta-fill px-6 py-2 border font-sync font-bold text-xs"
        >
          ENTER THE FORGE
        </Link>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-black z-[110] flex flex-col p-12 pointer-events-auto"
          >
             <button onClick={() => setIsOpen(false)} className="self-end p-4 border border-white/10 mb-12">
               <X size={32} />
             </button>
             <div className="flex flex-col gap-8">
               {links.map((link) => (
                 <Link
                   key={link.path}
                   to={link.path}
                   onClick={() => setIsOpen(false)}
                   className="text-5xl font-sync font-black hover:text-red-600 transition-colors"
                 >
                   {link.name}
                 </Link>
               ))}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;