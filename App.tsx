
import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import System from './pages/System';
import Work from './pages/Work';
import Packages from './pages/Packages';
import Contact from './pages/Contact';

// Explicitly define the props for the transition wrapper
interface PageTransitionWrapperProps {
  children: React.ReactNode;
}

const PageTransitionWrapper: React.FC<PageTransitionWrapperProps> = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20, filter: 'blur(10px) brightness(2)' }}
        transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
        className="relative min-h-screen"
      >
        <div className="absolute inset-0 pointer-events-none glitch-flash z-50 opacity-0 group-hover:opacity-100" />
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const FooterLink = ({ to, label }: { to: string; label: string }) => (
  <Link to={to} className="group block relative py-3 border-b border-white/5 transition-colors duration-300 hover:text-red-600">
    <span className="font-sync text-[11px] font-bold tracking-widest uppercase">{label}</span>
    <motion.div 
      className="absolute bottom-[-1px] left-0 h-[1px] bg-red-600 w-0 group-hover:w-full transition-all duration-300 ease-out"
      initial={{ width: 0 }}
      whileHover={{ width: '100%' }}
    />
  </Link>
);

const FooterExternalLink = ({ label }: { label: string }) => (
  <a href="#" className="group block relative py-3 border-b border-white/5 transition-colors duration-300 hover:text-red-600">
    <span className="font-sync text-[11px] font-bold tracking-widest uppercase">{label}</span>
    <motion.div 
      className="absolute bottom-[-1px] left-0 h-[1px] bg-red-600 w-0 group-hover:w-full transition-all duration-300 ease-out"
      initial={{ width: 0 }}
      whileHover={{ width: '100%' }}
    />
  </a>
);

const App: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <Router>
      {!isMobile && <CustomCursor />}
      <div className="relative z-10">
        <Navigation />
        <main className="pt-20 lg:pt-0">
          <PageTransitionWrapper>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/system" element={<System />} />
              <Route path="/work" element={<Work />} />
              <Route path="/packages" element={<Packages />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </PageTransitionWrapper>
        </main>
        
        {/* FULL VISUAL REDESIGN: SYSTEM-STYLE GRID FOOTER */}
        <footer className="relative bg-[#050505] border-t border-white/5 py-32 lg:py-48 px-6 lg:px-24 overflow-hidden">
          {/* Oversized Background Typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
            <span className="text-[15vw] lg:text-[18vw] font-sync font-black text-white/[0.04] uppercase leading-none tracking-tighter whitespace-nowrap">
              VELOCITY_FORGE
            </span>
          </div>

          {/* Industrial Depth Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none z-0" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
            {/* COLUMN 1: BRAND IDENTITY BLOCK */}
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-600 mt-1.5" />
                <div className="font-sync font-black text-2xl tracking-tighter leading-[0.9] flex flex-col uppercase">
                  <span>VELOCITY</span>
                  <span>FORGE</span>
                </div>
              </div>
              <div className="font-mono text-[9px] lg:text-[10px] tracking-[0.35em] text-white/30 uppercase leading-relaxed space-y-1">
                <p>STRATEGIC AUTHORITY INFRASTRUCTURE.</p>
                <p>GLOBAL EXECUTION ENGINE.</p>
                <p className="pt-4">ALL RIGHTS SECURED © MMXXIV.</p>
                <p>DESIGNED FOR FORCE.</p>
              </div>
            </div>

            {/* COLUMN 2: DIRECT_LINK */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-5 h-px bg-red-600" />
                <span className="font-mono text-[10px] tracking-[0.4em] text-white/40 uppercase">DIRECT_LINK</span>
              </div>
              <div className="flex flex-col">
                <FooterLink to="/system" label="THE SYSTEM" />
                <FooterLink to="/work" label="SELECTED WORK" />
                <FooterLink to="/about" label="AUTHORITY" />
                <FooterLink to="/" label="DOCS" />
              </div>
            </div>

            {/* COLUMN 3: ACCESS_POINTS */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-5 h-px bg-red-600" />
                <span className="font-mono text-[10px] tracking-[0.4em] text-white/40 uppercase">ACCESS_POINTS</span>
              </div>
              <div className="flex flex-col">
                <FooterExternalLink label="HUB_01 // LONDON" />
                <FooterExternalLink label="HUB_02 // DUBAI" />
                <FooterExternalLink label="HUB_03 // GLOBAL_NET" />
              </div>
            </div>

            {/* COLUMN 4: COMMAND_CENTER */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-5 h-px bg-red-600" />
                <span className="font-mono text-[10px] tracking-[0.4em] text-white/40 uppercase">COMMAND_CENTER</span>
              </div>
              <div className="flex flex-col">
                <FooterExternalLink label="LINKEDIN" />
                <FooterExternalLink label="TWITTER_X" />
                <FooterExternalLink label="GITHUB" />
                <FooterExternalLink label="EMAIL" />
              </div>
            </div>
          </div>

          {/* Micro System Detail (Bottom Right) */}
          <div className="absolute bottom-12 right-6 lg:right-12 pointer-events-none select-none">
            <div className="flex items-center gap-2 opacity-20">
              <div className="w-1.5 h-1.5 rounded-full bg-red-600" />
              <span className="font-mono text-[9px] tracking-[0.5em] uppercase">PRECISION_SYS</span>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
