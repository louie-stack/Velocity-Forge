import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';
import { Check } from 'lucide-react';

const Packages: React.FC = () => {
  const subtext = "Choose your level of engagement.";
  
  const plans = [
    {
      name: "STARTER",
      price: "£6,500",
      target: "Emerging Authority",
      features: [
        "Core Positioning Strategy",
        "High-Performance Landing Page",
        "Initial PR Placement Cycle",
        "Email Infrastructure Setup",
        "30 Days Support"
      ]
    },
    {
      name: "SIGNATURE",
      price: "£15,000",
      target: "Market Dominance",
      features: [
        "Full Ecosystem Build-out",
        "Multi-Tier PR Saturation",
        "Advanced Retention Automation",
        "Content Engineering Suite",
        "Bi-Weekly Strategy War-room"
      ],
      featured: true
    },
    {
      name: "CUSTOM",
      price: "£25,000+",
      target: "Total Category Takeover",
      features: [
        "White-Glove PR Retainer",
        "Custom Software Development",
        "Ecosystem Sustainability Engine",
        "Crisis Management Protocol",
        "Direct Access to Founders"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-40 px-6 lg:px-24 pb-32">
      <motion.h1 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-6xl lg:text-9xl font-sync font-black uppercase mb-8 leading-none"
      >
        BUILT FOR <br />DIFFERENT <span className="text-red-600">STAGES.</span>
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
        className="text-2xl font-mono text-white/40 mb-24 uppercase whitespace-nowrap overflow-hidden"
      >
        {subtext.split("").map((char, index) => (
          <span key={index}>
            {char}
          </span>
        ))}
      </motion.p>

      <div className="grid lg:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className={`relative p-8 lg:p-12 border ${plan.featured ? 'border-red-600 bg-zinc-900' : 'border-white/5 bg-zinc-950'} flex flex-col`}
          >
            {plan.featured && (
                <div className="absolute top-0 right-0 bg-red-600 px-4 py-1 font-sync font-bold text-[10px] tracking-widest text-white">
                    MOST AGGRESSIVE
                </div>
            )}
            
            <div className="mb-12">
              <h2 className="text-sm font-sync font-black text-red-600 tracking-widest mb-2">{plan.name}</h2>
              <div className="text-5xl lg:text-7xl font-sync font-black mb-2">{plan.price}</div>
              <p className="text-white/40 font-mono text-sm uppercase">{plan.target}</p>
            </div>

            <div className="flex-1 space-y-6 mb-12">
               {plan.features.map((feature, fIdx) => (
                 <div key={fIdx} className="flex items-start gap-3">
                   <Check size={16} className="text-red-600 shrink-0 mt-1" />
                   <span className="font-mono text-sm tracking-tight text-white/80">{feature}</span>
                 </div>
               ))}
            </div>

            <MagneticButton variant={plan.featured ? 'primary' : 'secondary'} className="w-full">
              INITIALIZE BUILD
            </MagneticButton>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Packages;