import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const metrics = [
    { value: "750+", label: "VERIFIED MEDIA PLACEMENTS" },
    { value: "20+", label: "YEARS CULTURAL PR EXPERIENCE" },
    { value: "10+", label: "YEARS DESIGNING UI/UX" },
    { value: "5+", label: "YEARS SOCIAL MEDIA EXPERTISE" }
  ];

  const subCopyText = "We turn chaos into authority for brands that don’t fit the mold.";
  const brandName = "VELOCITY FORGE";
  const infrastructureProtocolText = "INFRASTRUCTURE_PROTOCOL";

  return (
    <div className="bg-black text-white w-full overflow-hidden">
      {/* HERO SECTION - RESTRUCTURED FOR DOMINANCE AND CLARITY */}
      <section className="min-h-screen flex flex-col justify-start pt-[6vh] lg:pt-[8vh] pb-32 lg:pb-48 px-6 lg:px-24 relative overflow-hidden">
        {/* Full-Width Background Container */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Architectural / Industrial Background */}
          <div 
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat w-full h-full"
            style={{ 
              filter: 'grayscale(100%) brightness(0.3) contrast(1.1)',
              opacity: '0.8' 
            }}
          />
          
          {/* Directional Dark Gradient Overlay: Left-to-Right */}
          <div 
            className="absolute inset-0 w-full h-full"
            style={{ 
              background: 'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.35) 100%)' 
            }}
          />
        </div>
        
        {/* Global Grid Line */}
        <div className="absolute left-6 lg:left-24 top-0 bottom-0 w-px bg-white/5 z-10" />

        {/* Micro Text Label - Architectural Additive Element */}
        <div className="absolute top-16 lg:top-24 right-6 lg:right-24 hidden md:block pointer-events-none select-none z-30">
          <span className="font-mono text-[10px] tracking-[0.4em] text-white/40 uppercase">
            FORGE_PROTOCOL_01
          </span>
        </div>

        <div className="relative z-20 max-w-7xl flex flex-col items-start">
          {/* Headline Hierarchy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start"
          >
            {/* BRAND MARKER - Refined Structural Label with Looping Typing Animation */}
            <div className="flex items-center gap-4 mt-8 lg:mt-12 mb-12 lg:mb-16 ml-0">
              <div className="w-5 h-5 bg-red-600 shrink-0" />
              <motion.span 
                className="font-sync text-[8px] md:text-[9px] font-bold tracking-[0.6em] text-white/80 uppercase leading-none flex whitespace-nowrap overflow-hidden"
                animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  times: [0, 0.4, 0.6, 1],
                  ease: "steps(14, end)"
                }}
              >
                {brandName.split("").map((char, index) => (
                  <span key={index}>
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </motion.span>
            </div>

            {/* Primary Headline: Massive, Stamped, Clean with Metallic Sweep Interaction */}
            <motion.h1 
              className="relative text-6xl md:text-[9rem] lg:text-[11rem] font-sync font-black leading-[0.84] tracking-tighter flex flex-col items-start uppercase mb-10 cursor-default group"
              whileHover="hover"
            >
              {/* Base Headline Content */}
              <span className="relative z-10 text-white">
                <span className="block">BUILT FAST.</span>
                <span className="block mt-2"><span className="text-red-600">FORGED</span> TO LAST.</span>
              </span>

              {/* Metallic Sweep Overlay - Only visible on desktop hover */}
              <motion.span 
                className="absolute inset-0 z-20 pointer-events-none select-none hidden lg:block text-transparent bg-clip-text bg-no-repeat"
                style={{
                  backgroundImage: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
                  backgroundSize: '200% 100%',
                  WebkitBackgroundClip: 'text',
                }}
                variants={{
                  hover: { 
                    backgroundPosition: ['100% 0%', '-100% 0%'],
                  }
                }}
                transition={{ 
                  duration: 0.8, 
                  ease: "easeInOut" 
                }}
                aria-hidden="true"
              >
                <span className="block">BUILT FAST.</span>
                <span className="block mt-2">FORGED TO LAST.</span>
              </motion.span>
            </motion.h1>

            {/* Sub Copy: Muted, Not Dominating, One Line with Looping Typing Animation */}
            <motion.p 
              className="text-base md:text-xl font-mono text-white/40 uppercase tracking-tight mb-12 whitespace-nowrap overflow-hidden"
              animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                times: [0, 0.4, 0.6, 1],
                ease: "linear"
              }}
            >
              {subCopyText.split("").map((char, index) => (
                <span key={index}>
                  {char}
                </span>
              ))}
            </motion.p>

            {/* CTA Group - Positioned lower for better visual breathing room */}
            <div className="flex flex-wrap gap-4 mt-8 lg:mt-12">
              <Link to="/contact">
                <MagneticButton>
                  ENTER THE FORGE <ChevronRight size={14} className="ml-1" />
                </MagneticButton>
              </Link>
              <Link to="/system">
                <MagneticButton variant="secondary">
                  VIEW OUR SYSTEM
                </MagneticButton>
              </Link>
            </div>

            {/* STATUS LINE - Tactical System Indicator - MOVED LOWER (Changed mt-10 to mt-16) */}
            <div className="mt-16 flex items-center gap-3 select-none pointer-events-none">
              <motion.div 
                className="w-1.5 h-1.5 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.6)]"
                animate={{ opacity: [1, 0.6, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="font-mono text-[10px] lg:text-[11px] tracking-[0.4em] text-[#6b6b6b] uppercase opacity-70">
                TRANSMISSION_SECURE
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP SECTION - REFINED PREMIUM DATA RIBBON */}
      <section className="w-full bg-[#0a0a0a] border-t border-white/10 border-b border-white/10 py-8 lg:py-10 relative z-30 overflow-hidden">
        {/* Subtle Horizontal Depth Gradient & Grain */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-[#0a0a0a] to-zinc-950 opacity-40 pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")', backgroundSize: '150px 150px' }} />

        {/* Edge Containment Fades */}
        <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-[#0a0a0a] to-transparent z-20 pointer-events-none" />

        <div className="relative flex items-center whitespace-nowrap">
          <motion.div 
            className="flex items-center gap-16 lg:gap-32"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          >
            {[...metrics, ...metrics].map((metric, idx) => (
              <div key={idx} className="flex items-center gap-16 lg:gap-32">
                <div className="flex items-center gap-4">
                  <span className="text-lg lg:text-2xl font-sync font-black text-[#ededed] tracking-[0.1em] uppercase leading-none">
                    {metric.value} 
                    <span className="ml-3 text-[#ededed]/50 font-medium tracking-[0.2em] text-[0.7em] lg:text-[0.6em]">
                      {metric.label}
                    </span>
                  </span>
                </div>
                
                <div className="w-[1px] h-4 lg:h-6 bg-white/15" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* MANIFESTO SECTION - VISUALLY ENHANCED REFINEMENT */}
      <section className="py-32 lg:py-64 px-6 lg:px-24 bg-zinc-950 border-y border-white/5 relative overflow-hidden">
        {/* Cinematic Background Enhancements */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Subtle Radial Vignette behind Headline */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-full opacity-[0.08]" 
            style={{ background: 'radial-gradient(circle at 25% 50%, rgba(220,38,38,0.4) 0%, transparent 60%)' }} 
          />
          {/* Ambient Gradient Bleed */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/40" />
          {/* Soft Industrial Grain Drift */}
          <motion.div 
            className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-[length:200px_200px]"
            animate={{ backgroundPosition: ['0px 0px', '40px 40px'] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Micro Labels */}
        <div className="absolute top-12 right-6 lg:right-24 z-20 pointer-events-none select-none">
          <span className="font-mono text-[9px] tracking-[0.5em] text-white/25 uppercase">SYSTEM_MANIFESTO_V4</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 relative z-10">
          <div className="flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl lg:text-7xl font-sync font-black uppercase mb-8 leading-none">
                WE DON'T BUILD BRANDS.<br />
                WE BUILD <span className="text-red-600 font-black tracking-[-0.07em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">AUTHORITY.</span>
              </h2>
              <div className="h-px w-24 bg-red-600/20 mt-8 relative">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-red-600 w-full origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "circOut" }}
                />
              </div>
            </motion.div>

            {/* Bottom Left Micro Tag */}
            <div className="mt-12 flex items-center gap-2 opacity-40">
              <div className="w-2 h-2 bg-red-600" />
              <span className="font-mono text-[9px] tracking-[0.4em] uppercase">TRANSMISSION_SECURE</span>
            </div>
          </div>

          <div className="flex flex-col gap-14">
            {[
              { text: "NOISE IS EASY.", sub: "Visibility is a commodity. Authority is an asset." },
              { text: "POSITIONING IS POWER.", sub: "If you aren't defining your category, you're competing in someone else's." },
              { text: "VISIBILITY WITHOUT STRUCTURE COLLAPSES.", sub: "Infrastructure first. Hype second." },
              { text: "PR WITHOUT INFRASTRUCTURE FADES.", sub: "We build the systems that catch and convert the attention." },
            ].map((item, idx) => (
              <div key={idx} className="group cursor-default">
                <div className="flex items-center gap-4 mb-3 overflow-hidden">
                  <div className="relative w-8 h-[2px] bg-red-600/20 group-hover:w-16 transition-all duration-500 overflow-hidden shrink-0">
                    <motion.div 
                      className="absolute inset-0 bg-red-600 origin-left"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + idx * 0.1, ease: "circOut" }}
                    />
                  </div>
                  <motion.h3 
                    className="text-2xl lg:text-4xl font-sync font-bold tracking-tighter uppercase text-white group-hover:text-red-600 transition-colors duration-300"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                  >
                    {item.text}
                  </motion.h3>
                </div>
                <motion.p 
                  className="font-mono text-white/55 max-w-md ml-12 group-hover:text-white transition-colors duration-300 leading-relaxed text-sm md:text-base"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                >
                  {item.sub}
                </motion.p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE FORGE SYSTEM - BENTO GRID REDESIGN */}
      <section className="bg-black py-32 lg:py-64 px-6 lg:px-24">
        {/* Top Micro Header */}
        <div className="flex items-center gap-4 mb-4 select-none pointer-events-none">
          <div className="w-[1px] h-6 bg-red-600" />
          <motion.span 
            className="font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase whitespace-nowrap overflow-hidden"
            animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              times: [0, 0.4, 0.6, 1],
              ease: "steps(22, end)"
            }}
          >
            {infrastructureProtocolText}
          </motion.span>
        </div>
        
        <h2 className="text-4xl lg:text-7xl font-sync font-black uppercase mb-16 lg:mb-24 leading-none">
          THE <span className="text-red-600">FORGE</span> SYSTEM.
        </h2>

        {/* 2x2 Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5 border border-white/5 overflow-hidden">
          {[
            { tag: "VF_MOD_01", title: "BRANDING", desc: "Engineered market entry for the outliers.", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2064&auto=format&fit=crop" },
            { tag: "VF_MOD_02", title: "DEVELOPMENT", desc: "High-performance digital infrastructure.", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" },
            { tag: "VF_MOD_03", title: "PR & MEDIA", desc: "Aggressive PR and cultural saturation.", image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop" },
            { tag: "VF_MOD_04", title: "MARKETING", desc: "Automation and retention mastery.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" },
          ].map((card, idx) => (
            <motion.div 
              key={idx}
              className="relative aspect-square lg:aspect-[1.5/1] bg-zinc-950 p-8 lg:p-12 group cursor-pointer overflow-hidden transition-colors duration-500 hover:bg-zinc-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover="hover"
            >
              {/* Refined Background Imagery Component */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <motion.div
                  className="w-full h-full bg-cover bg-center"
                  style={{ 
                    backgroundImage: `url(${card.image})`,
                    filter: 'grayscale(100%) blur(1px) brightness(0.5)'
                  }}
                  variants={{
                    hover: { 
                      opacity: 0.35,
                      scale: 1.02
                    }
                  }}
                  initial={{ opacity: 0.25, scale: 1 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
                {/* Single Subtle Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-transparent" />
              </div>

              {/* Corner Micro Detail */}
              <div className="absolute top-6 left-6 w-2 h-2 border-t border-l border-white/10 group-hover:border-red-600/40 transition-colors duration-300 z-10" />
              <div className="absolute bottom-6 right-6 w-2 h-2 border-b border-r border-white/10 group-hover:border-red-600/40 transition-colors duration-300 z-10" />

              <div className="relative z-10 h-full flex flex-col">
                <span className="font-mono text-[9px] tracking-[0.4em] text-white/20 uppercase mb-8 group-hover:text-red-600/40 transition-colors">
                  {card.tag}
                </span>
                
                <h3 className="text-4xl lg:text-6xl font-sync font-black tracking-tighter uppercase mb-6 leading-none transition-colors duration-300 group-hover:text-red-600">
                  {card.title}
                </h3>
                
                <div className="w-12 h-1 bg-red-600/20 mb-8 transition-all duration-500 group-hover:w-24 group-hover:bg-red-600 group-hover:shadow-[0_0_15px_rgba(220,38,38,0.4)]" />
                
                <p className="font-mono text-base lg:text-xl text-white/40 uppercase tracking-widest leading-relaxed max-w-sm group-hover:text-white/70 transition-colors duration-300">
                  {card.desc}
                </p>

                <div className="mt-auto flex justify-end">
                   <motion.div 
                    variants={{
                      hover: { x: 5, y: -5, opacity: 1 }
                    }}
                    className="opacity-0 transition-opacity"
                   >
                     <ArrowUpRight size={32} className="text-red-600" />
                   </motion.div>
                </div>
              </div>

              {/* Subtle background lift layer */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROOF SECTION - REFINED AUTHORITY VALIDATION */}
      <section className="py-32 lg:py-48 px-6 lg:px-24 bg-white text-black relative overflow-hidden">
        {/* Subtle Background Texture for this section */}
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-multiply" 
          style={{ 
            backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")`,
            backgroundSize: '180px 180px'
          }} 
        />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Micro Label */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 bg-red-600 shrink-0" />
            <span className="font-mono text-[9px] tracking-[0.5em] text-zinc-400 uppercase">PRESS_VALIDATION</span>
          </div>

          {/* Headline Hierarchy Refinement */}
          <div className="flex flex-col items-start">
            <h2 className="font-sync font-black uppercase tracking-tighter leading-[0.85]">
              <span className="block text-[clamp(2.5rem,7vw,8rem)] text-black">AUTHORITY IS</span>
              <span className="block text-[clamp(4.5rem,15vw,10.5rem)] text-red-600 mt-[-0.05em]">EARNED.</span>
            </h2>
            
            {/* Secondary Red Accent Underline */}
            <div className="w-20 h-[2px] bg-red-600 mt-8" />
          </div>

          {/* Structural Divider */}
          <div className="w-full h-px bg-black/[0.08] my-24 lg:my-32" />
          
          {/* Press Placements Grid - Refined Weights and Opacity */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-16 gap-x-12 items-center">
            {[
              "METAL DEVASTATION",
              "METAL INJECTION",
              "DELIRIUM MAG",
              "U.TODAY",
              "HORROR PUB",
              "CRYPTO INSIDER",
              "TECH CRUNCH",
              "REUTERS",
              "FORBES",
              "WIRED"
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="font-sync font-black text-[10px] lg:text-[14px] tracking-tight text-center text-zinc-400 hover:text-black transition-colors duration-200 cursor-default uppercase"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Subtle grid pattern for extra architectural feel */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
      </section>
    </div>
  );
};

export default Home;