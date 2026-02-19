import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MagneticButton from '../components/MagneticButton';
import { ChevronRight } from 'lucide-react';

const About: React.FC = () => {
  const operators = [
    {
      name: "Marshall B.",
      primaryRole: "Co-Founder",
      specialization: "Cultural Authority & PR Architect",
      bio: "Over 20 years navigating metal, horror, crypto, and global press circuits. Marshall built Velocity Forge from the underground up — engineering narrative dominance, strategic press infrastructure, and long-term authority systems that move markets.",
      credibility: "CULTURAL_MEDIA_ARCHITECTURE // 20+ YEARS",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
      capabilities: [
        "20+ years global media relationships",
        "750+ verified press placements engineered",
        "Metal, horror & crypto cultural authority",
        "Long-term narrative dominance systems"
      ]
    },
    {
      name: "Mau P.",
      primaryRole: "Co-Founder",
      specialization: "Systems & Growth Architect",
      bio: "Mau engineers the infrastructure behind Velocity Forge. From web systems to growth architecture, he builds scalable digital frameworks that convert attention into structured leverage. His background bridges technical execution and strategic amplification — ensuring every system compounds.",
      credibility: "SYSTEMS_ENGINEERING // SCALABLE_INFRASTRUCTURE",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
      capabilities: [
        "Scalable infrastructure architecture",
        "Conversion-driven growth frameworks",
        "Technical + strategic amplification systems",
        "Web ecosystems built for leverage"
      ]
    },
    {
      name: "Louie H.",
      primaryRole: "Creative Director",
      specialization: "Design & Experience Engineering",
      bio: "Louie leads brand execution, interface design, and UI/UX architecture. His work transforms positioning into precision — building digital environments that command authority, attention, and conversion. Every system is engineered for behavioral impact.",
      credibility: "DESIGN_EXECUTION // UI_UX_ARCHITECTURE",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
      capabilities: [
        "10+ years UI/UX architecture",
        "Authority-driven digital environments",
        "High-impact brand execution systems",
        "Behavioral design engineered for conversion"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-40 px-6 lg:px-24 pb-32 overflow-hidden">
      {/* HERO SECTION - RETAINED */}
      <motion.h1 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-6xl lg:text-[10rem] font-sync font-black uppercase leading-none mb-12"
      >
        WE EXIST FOR THE <span className="text-red-600">OUTLIERS.</span>
      </motion.h1>

      <div className="grid lg:grid-cols-2 gap-24 items-start mb-32">
        {/* UPDATED INTRO BLOCK: VISION & IMPACT FOCUS */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            {/* Micro Label Section 1 */}
            <div className="flex items-center gap-2 opacity-30 select-none">
              <motion.span 
                className="font-mono text-[9px] tracking-[0.4em] uppercase whitespace-nowrap overflow-hidden"
                animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  times: [0, 0.4, 0.6, 1],
                  ease: "steps(20, end)"
                }}
              >
                STRUCTURAL_MODEL_V1
              </motion.span>
            </div>
            
            <h2 className="text-2xl lg:text-4xl font-sync font-black text-white uppercase leading-[1.15]">
              VELOCITY FORGE BUILDS STRUCTURAL AUTHORITY<br />
              FOR BRANDS THAT <span className="text-red-600">REFUSE TO PLAY SMALL.</span>
            </h2>
            <div className="space-y-8">
              <p className="text-xl text-white/40 font-mono leading-relaxed">
                Velocity Forge exists to turn cultural positioning into measurable dominance. 
                We don’t chase attention. We engineer systems that command it.
                <br /><br />
                We build infrastructure that compounds authority — across media, digital ecosystems, and high-impact creative execution.
                <br /><br />
                Our work doesn’t generate noise. It builds leverage.
              </p>
              <p className="text-2xl font-sync font-black text-red-600 uppercase tracking-tighter italic">
                THIS IS NOT MARKETING.<br />
                THIS IS STRUCTURAL ADVANTAGE.
              </p>
            </div>
          </div>
        </motion.div>

        {/* UPDATED STATS COLUMN: REFINED HIERARCHY */}
        <div className="space-y-16 border-l border-white/10 pl-12">
           {[
             { 
               number: "20+", 
               title: "YEARS CULTURAL PR EXPERIENCE", 
               desc: "Deep-rooted press relationships across metal, horror, crypto, and global media ecosystems." 
             },
             { 
               number: "10+", 
               title: "YEARS DESIGNING UI/UX", 
               desc: "Building digital environments engineered for authority, clarity, and conversion." 
             },
             { 
               number: "750+", 
               title: "VERIFIED MEDIA PLACEMENTS", 
               desc: "Strategic coverage placements that convert positioning into measurable credibility." 
             },
             { 
               number: "5+", 
               title: "YEARS SOCIAL MEDIA EXPERTISE", 
               desc: "Scaling narratives across platforms with precision-led cultural amplification." 
             }
           ].map((item, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.1 }}
               viewport={{ once: true }}
               className="group"
             >
               <span className="block text-red-600 font-sync font-black text-5xl mb-3 tracking-tighter">{item.number}</span>
               <h3 className="text-2xl font-sync font-bold uppercase mb-4 text-white">{item.title}</h3>
               <p className="text-white/30 font-mono group-hover:text-white transition-colors duration-300 leading-relaxed">{item.desc}</p>
             </motion.div>
           ))}
        </div>
      </div>

      {/* LEADERSHIP SECTION - REFINED WITH STRUCTURED PORTRAITS & CAPABILITIES */}
      <section className="relative py-16 mb-32">
        {/* Micro Label Section 2 */}
        <div className="flex items-center gap-2 opacity-30 select-none mb-4">
          <motion.span 
            className="font-mono text-[9px] tracking-[0.4em] uppercase whitespace-nowrap overflow-hidden"
            animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              times: [0, 0.4, 0.6, 1],
              ease: "steps(18, end)"
            }}
          >
            OPERATOR_STRUCTURE
          </motion.span>
        </div>

        {/* Background Decorative Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span className="text-[25vw] font-sync font-black text-white/[0.01] uppercase leading-none tracking-tighter">
            LEADERSHIP
          </span>
        </div>

        <div className="relative z-10">
          <div className="mb-24">
            <span className="font-mono text-[9px] tracking-[0.5em] text-white/25 uppercase block mb-4">
              OPERATOR_STRUCTURE_V1
            </span>
            <h2 className="text-5xl lg:text-7xl font-sync font-black text-white uppercase leading-none">
              LEADERSHIP
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-0 lg:gap-0 items-stretch border-x border-white/5 bg-zinc-950/20">
            {operators.map((op, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`flex flex-col group h-full relative p-6 lg:p-10 transition-all duration-500 hover:bg-white/[0.02] ${idx < 2 ? 'lg:border-r border-white/5' : ''}`}
              >
                {/* 1️⃣ Structured Portrait Block */}
                <div className="relative aspect-[3/4] w-full mb-8 overflow-hidden bg-zinc-900 border border-white/5">
                  {/* Oversized Background Initial */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none z-0">
                    <span className="text-[20vw] font-sync font-black">{op.name.charAt(0)}</span>
                  </div>
                  
                  <motion.img 
                    src={op.image} 
                    alt={op.name} 
                    className="relative z-10 w-full h-full object-cover grayscale contrast-[1.25] brightness-[0.8] transition-all duration-700 group-hover:scale-[1.02] group-hover:brightness-[1]" 
                  />
                  
                  {/* Edge Vignette */}
                  <div className="absolute inset-0 z-20 shadow-[inset_0_0_60px_rgba(0,0,0,0.5)] pointer-events-none" />
                  
                  {/* Micro Tactical Detail: Crosshair */}
                  <div className="absolute top-6 right-6 w-5 h-5 z-30 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-red-600/60" />
                    <div className="absolute left-1/2 top-0 w-[1px] h-full bg-red-600/60" />
                  </div>

                  {/* Red accent line at edge */}
                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-600 transition-all duration-500 group-hover:w-full z-30" />
                </div>

                {/* 2️⃣ Content Hierarchy */}
                <div className="flex flex-col h-full">
                  <div className="mb-6">
                    <h3 className="text-4xl lg:text-5xl font-sync font-black text-white uppercase tracking-tighter leading-[0.9] relative inline-block">
                      {op.name}
                      <div className="absolute -bottom-2 left-0 h-0.5 bg-red-600 w-0 group-hover:w-full transition-all duration-500 ease-out" />
                    </h3>
                    
                    <div className="mt-6 space-y-1">
                      <p className="text-[11px] font-sync font-bold tracking-[0.3em] uppercase text-white/70">
                        {op.primaryRole}
                      </p>
                      <p className="text-[10px] font-sync font-bold tracking-[0.15em] uppercase text-red-600">
                        {op.specialization}
                      </p>
                    </div>
                  </div>

                  <p className="text-[13px] md:text-sm text-white/35 font-mono leading-relaxed mb-8 group-hover:text-white/70 transition-colors duration-500">
                    {op.bio}
                  </p>

                  {/* 3️⃣ Key Capabilities Section */}
                  <div className="mb-10">
                    <h4 className="text-[10px] font-sync font-bold tracking-[0.2em] uppercase text-white/30 mb-4 select-none">KEY CAPABILITIES</h4>
                    <ul className="space-y-3">
                      {op.capabilities.map((cap, cIdx) => (
                        <li key={cIdx} className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-600 flex-shrink-0" />
                          <span className="text-[12px] font-mono text-white/50 tracking-tight group-hover:text-white/80 transition-colors duration-500">{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-white/20 uppercase group-hover:text-red-600/60 transition-colors">
                      {op.credibility}
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-white/5 group-hover:bg-red-600/50 transition-colors duration-500" />
                  </div>
                </div>

                {/* Subtle Card Glow */}
                <div className="absolute inset-0 bg-red-600/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSITION TO WORK BLOCK - RETAINED */}
      <section className="relative py-24 lg:py-48 mt-16 overflow-hidden border-t border-white/5">
        <div className="absolute top-12 left-0 w-full flex justify-center z-30 select-none pointer-events-none px-6 lg:px-24">
          <div className="w-full max-w-7xl flex justify-start items-center gap-2 opacity-30">
            <motion.span 
              className="font-mono text-[9px] tracking-[0.4em] uppercase whitespace-nowrap overflow-hidden"
              animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                times: [0, 0.4, 0.6, 1],
                ease: "steps(15, end)"
              }}
            >
              PROOF_ENGINE_V2
            </motion.span>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-20" />
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span className="text-[25vw] font-sync font-black text-white/[0.025] uppercase leading-none tracking-tighter">
            PROOF
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center">
          <div className="relative w-full flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center flex flex-col items-center flex-1"
            >
              <h2 className="text-4xl lg:text-[7.5rem] font-sync font-black uppercase leading-[0.85] mb-20 select-none tracking-tighter">
                <span className="text-white block">AUTHORITY IS BUILT.</span>
                <span className="text-red-600 block mt-1 tracking-[0.05em]">PROOF IS SHOWN.</span>
              </h2>
              
              <Link to="/work">
                <MagneticButton className="h-24 px-16 text-xl hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:brightness-125 transition-all duration-300 ease-out border-white/20 w-full md:w-auto min-w-[320px]">
                  VIEW SELECTED WORK <ChevronRight size={26} className="ml-2" />
                </MagneticButton>
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-12 right-6 lg:right-12 select-none pointer-events-none hidden lg:block">
          <div className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase space-y-1 text-right">
            <p>PORTFOLIO_INDEX: <span className="text-white/50">ACTIVE</span></p>
            <p>AUTHORITY_SIGNAL: <span className="text-red-600/50 font-bold">VERIFIED</span></p>
          </div>
        </div>

        <div className="absolute bottom-12 left-12 opacity-10 hidden lg:block">
           <span className="font-mono text-[8px] tracking-[0.4em] uppercase">SYSTEMS_READOUT // SECURE</span>
        </div>
      </section>
    </div>
  );
};

export default About;