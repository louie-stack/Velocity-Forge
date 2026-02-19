import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';
import { ArrowUpRight, TrendingUp, Newspaper, Shield, LayoutGrid } from 'lucide-react';

const Work: React.FC = () => {
  const subtext = "Structural authority engineered across culture, infrastructure, and digital ecosystems.";

  const caseStudies = [
    {
      title: "1322 Maple House of the Dead",
      category: "ALT HORROR",
      transformation: "Haunted attraction → 10x web presence in 48 hours",
      description: "Rebuilt digital identity, engineered a high-conversion funnel, and transformed a local haunted attraction into a dominant digital presence with measurable authority and visibility.",
      img: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Lunar Digital Assets",
      category: "WEB3 AGENCY",
      transformation: "Marketing agency rebrand → conversion-driven authority positioning",
      description: "Engineered a modern Web3 presence designed for clarity, trust, and high-conversion positioning within a competitive digital asset ecosystem.",
      img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Mau Studio",
      category: "AI CONSULTING",
      transformation: "AI automation brand → premium positioning & infrastructure clarity",
      description: "Structured brand identity and digital environment built to communicate precision, technical depth, and scalable automation expertise.",
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Cardinal Painting",
      category: "LOCAL SERVICE BRAND",
      transformation: "Traditional contractor → premium conversion-driven web presence",
      description: "Designed and built a high-trust, lead-focused website for a competitive local painting company. Elevated brand perception, clarified service positioning, and engineered a streamlined conversion funnel optimized for quote generation.",
      img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  const results = [
    { 
      icon: <TrendingUp size={36} strokeWidth={1} />,
      label: "GROWTH ENGINE",
      headline: ["10X MARKET", "AMPLIFICATION"] 
    },
    { 
      icon: <Newspaper size={36} strokeWidth={1} />,
      label: "PRESS DOMINANCE",
      headline: ["750+ VERIFIED", "MEDIA PLACEMENTS"] 
    },
    { 
      icon: <Shield size={36} strokeWidth={1} />,
      label: "CULTURAL AUTHORITY",
      headline: ["20+ YEARS", "CULTURAL AUTHORITY"] 
    },
    { 
      icon: <LayoutGrid size={36} strokeWidth={1} />,
      label: "CONVERSION SYSTEMS",
      headline: ["PRECISION-BUILT", "CONVERSION SYSTEMS"] 
    }
  ];

  const beforeAfter = {
    before: [
      "Static brochure site",
      "Weak cultural positioning",
      "No structured authority",
      "Low conversion clarity"
    ],
    after: [
      "Engineered authority ecosystem",
      "Clear niche dominance",
      "Conversion-optimized digital infrastructure",
      "Structured growth architecture"
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white pt-40 px-6 lg:px-24 pb-32 overflow-hidden">
      {/* HERO SECTION */}
      <section className="mb-16">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-6xl lg:text-9xl font-sync font-black uppercase leading-none"
        >
          PROOF OF <span className="text-red-600">PRESSURE.</span>
        </motion.h1>
        
        {/* Subtext with Typing Animation */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] 
          }}
          transition={{ 
            opacity: { duration: 0.5 },
            clipPath: {
              duration: 4,
              repeat: Infinity,
              times: [0, 0.4, 0.6, 1],
              ease: "linear"
            }
          }}
          className="text-xl font-mono text-white/40 uppercase mt-4 max-w-2xl whitespace-nowrap overflow-hidden"
        >
          {subtext.split("").map((char, index) => (
            <span key={index}>
              {char}
            </span>
          ))}
        </motion.p>
      </section>

      {/* FEATURED CASE STUDIES */}
      <section className="space-y-12 mb-24">
        {caseStudies.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 border-t border-white/5 first:border-t-0`}
          >
            {/* Image Block */}
            <div className="relative aspect-[16/10] bg-zinc-900 overflow-hidden border border-white/5 group">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>

            {/* Content Block */}
            <div className="flex flex-col items-start text-left">
              <motion.span 
                animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  times: [0, 0.4, 0.6, 1],
                  ease: "linear"
                }}
                className="font-mono text-[10px] tracking-[0.4em] text-white/30 uppercase mb-4 whitespace-nowrap overflow-hidden inline-block"
              >
                {project.category}
              </motion.span>
              <h2 className="text-4xl lg:text-5xl font-sync font-black uppercase mb-4 tracking-tighter leading-tight">
                {project.title}
              </h2>
              <div className="w-full h-[1px] bg-red-600 mb-6" />
              <p className="text-red-600 font-sync font-bold uppercase text-xs mb-6 tracking-widest leading-relaxed">
                {project.transformation}
              </p>
              <p className="font-mono text-white/40 leading-relaxed mb-8 max-w-lg">
                {project.description}
              </p>
              <MagneticButton className="px-6 py-3 text-[10px] flex items-center gap-2">
                VIEW CASE STUDY <ArrowUpRight size={14} />
              </MagneticButton>
            </div>
          </motion.div>
        ))}
      </section>

      {/* RESULTS UNDER PRESSURE */}
      <section className="py-16 border-y border-white/10 mb-20">
        <h2 className="font-sync font-black text-xs tracking-[0.5em] text-red-600 uppercase mb-12 text-center">RESULTS UNDER PRESSURE</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {results.map((result, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="px-6 py-12 bg-zinc-950/50 border border-white/5 text-center group hover:border-red-600/30 transition-all duration-500 flex flex-col items-center justify-center min-h-[280px]"
            >
              {/* Icon */}
              <div className="text-white/85 mb-8 group-hover:text-white transition-colors duration-500">
                {result.icon}
              </div>

              {/* Red Micro Label */}
              <span className="font-sync font-black text-[9px] tracking-[0.3em] text-red-600 uppercase mb-3 block">
                {result.label}
              </span>

              {/* Main Headline */}
              <p className="font-sync font-black text-lg lg:text-xl uppercase text-white leading-tight group-hover:text-red-600 transition-colors duration-500">
                {result.headline[0]}<br />{result.headline[1]}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BEFORE / AFTER FRAMING */}
      <section className="max-w-7xl mx-auto">
        <h2 className="text-4xl lg:text-7xl font-sync font-black uppercase mb-16 text-center leading-none">
          FROM POSITIONING TO <span className="text-red-600">DOMINANCE.</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-px bg-white/5 border border-white/5">
          {/* BEFORE */}
          <div className="bg-zinc-950 p-8 lg:p-12">
            <h3 className="font-sync font-black text-xl tracking-widest text-white/20 uppercase mb-10 border-b border-white/5 pb-4">BEFORE</h3>
            <ul className="space-y-6">
              {beforeAfter.before.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20 flex-shrink-0" />
                  <span className="font-mono text-white/40 uppercase tracking-widest text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* AFTER */}
          <div className="bg-zinc-900/50 p-8 lg:p-12">
            <h3 className="font-sync font-black text-xl tracking-widest text-red-600 uppercase mb-10 border-b border-red-600/20 pb-4">AFTER</h3>
            <ul className="space-y-6">
              {beforeAfter.after.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600 flex-shrink-0 animate-pulse" />
                  <span className="font-mono text-white uppercase tracking-widest text-sm font-bold">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Work;