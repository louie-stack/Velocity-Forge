
import React from 'react';
import { motion } from 'framer-motion';

const System: React.FC = () => {
  const phases = [
    { 
        id: "01", 
        name: "POSITION", 
        title: "STRATEGIC FOUNDATION",
        content: "We find the gap in the market and wedge it open. Using industrial-grade research, we position your brand as the only logical authority in its space.",
        tags: ["Market Mapping", "Competitor Audit", "Archetype Definition"]
    },
    { 
        id: "02", 
        name: "STRUCTURE", 
        title: "DIGITAL INFRASTRUCTURE",
        content: "Beautiful design is useless if the engine fails. We build high-tech, lightning-fast digital environments designed for maximum conversion and reliability.",
        tags: ["Full-Stack Dev", "UX Engineering", "Conversion Mapping"]
    },
    { 
        id: "03", 
        name: "AMPLIFY", 
        title: "AUTHORITY SATURATION",
        content: "Cultural engineering. We place you in the path of your audience through strategic PR, content marketing, and targeted media saturation.",
        tags: ["Aggressive PR", "Media Buying", "Story Engineering"]
    },
    { 
        id: "04", 
        name: "SUSTAIN", 
        title: "REVENUE REINFORCEMENT",
        content: "Email marketing is audience ownership. We automate the relationship, turning short-term hype into long-term leverage and recurring authority.",
        tags: ["Email Automation", "Retention Logic", "Data Analysis"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-40 px-6 lg:px-24 pb-32">
      <div className="max-w-4xl mb-24">
        <h1 className="text-6xl lg:text-9xl font-sync font-black uppercase mb-8">THE <span className="text-red-600">FORGE</span> SYSTEM.</h1>
        <p className="text-2xl font-mono text-white/60">A multi-phase engineering process designed to turn noise into unshakeable market authority.</p>
      </div>

      <div className="space-y-4">
        {phases.map((phase, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group relative border border-white/5 bg-zinc-950 p-8 lg:p-16 hover:bg-zinc-900 transition-all duration-500 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-red-600 transition-all duration-500" />
            
            <div className="flex flex-col lg:flex-row items-start gap-12 relative z-10">
              <span className="text-6xl lg:text-8xl font-sync font-black text-white/5 group-hover:text-red-600/20 transition-colors">
                {phase.id}
              </span>
              
              <div className="flex-1">
                <h3 className="text-red-600 font-sync font-black text-sm tracking-widest mb-4 group-hover:translate-x-2 transition-transform">{phase.name}</h3>
                <h2 className="text-3xl lg:text-5xl font-sync font-bold uppercase mb-6">{phase.title}</h2>
                <p className="text-xl text-white/40 font-mono mb-8 max-w-2xl group-hover:text-white/80 transition-colors">{phase.content}</p>
                
                <div className="flex flex-wrap gap-4">
                    {phase.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-3 py-1 border border-white/10 text-[10px] font-mono tracking-widest uppercase bg-black text-white/60">{tag}</span>
                    ))}
                </div>
              </div>
            </div>
            
            {/* Background design elements */}
            <div className="absolute right-[-5%] top-[-5%] text-[20rem] font-sync font-black text-white/[0.02] pointer-events-none select-none">
              {phase.name}
            </div>
          </motion.div>
        ))}
      </div>

      {/* CALLOUT */}
      <section className="mt-32 p-12 bg-red-600 text-white font-sync flex flex-col items-center justify-center text-center">
         <h2 className="text-4xl lg:text-6xl font-black mb-6 uppercase">
          AUTHORITY IS NOT DESIGNED.<br />IT IS FORGED.
         </h2>
         <p className="text-xl font-mono max-w-3xl opacity-80 mb-8">
          Strategy. Infrastructure. Distribution. Reinforcement. Every layer engineered under pressure.
         </p>
         <div className="h-1 w-32 bg-white/20" />
      </section>
    </div>
  );
};

export default System;
