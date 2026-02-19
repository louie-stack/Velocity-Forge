import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';
import { Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    budget: '£15k+'
  });

  const subtext = "Tell us about the mission. No safe projects.";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-40 px-6 lg:px-24 pb-32">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div 
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(20px) brightness(3)' }}
            className="max-w-4xl"
          >
            <h1 className="text-6xl lg:text-9xl font-sync font-black uppercase mb-8 leading-none">
              ENTER THE <br /><span className="text-red-600">FORGE.</span>
            </h1>
            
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
              className="text-2xl font-mono text-white/40 mb-16 uppercase whitespace-nowrap overflow-hidden"
            >
              {subtext.split("").map((char, index) => (
                <span key={index}>
                  {char}
                </span>
              ))}
            </motion.p>

            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-2 group">
                  <label className="font-sync font-black text-xs tracking-widest text-red-600 uppercase">IDENTIFIER</label>
                  <input 
                    required
                    type="text" 
                    placeholder="NAME / ALIAS"
                    className="w-full bg-transparent border-b border-white/10 p-4 font-mono focus:border-red-600 focus:outline-none transition-all duration-300"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-sync font-black text-xs tracking-widest text-red-600 uppercase">COMM CHANNEL</label>
                  <input 
                    required
                    type="email" 
                    placeholder="EMAIL@ADDRESS.COM"
                    className="w-full bg-transparent border-b border-white/10 p-4 font-mono focus:border-red-600 focus:outline-none transition-all duration-300"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-sync font-black text-xs tracking-widest text-red-600 uppercase">THE MISSION</label>
                <textarea 
                  required
                  placeholder="WHAT ARE WE BUILDING? WHAT IS THE TARGET?"
                  className="w-full bg-transparent border border-white/10 p-8 font-mono min-h-[200px] focus:border-red-600 focus:outline-none transition-all duration-300"
                  value={formData.project}
                  onChange={(e) => setFormData({...formData, project: e.target.value})}
                />
              </div>

              <div className="space-y-4">
                 <label className="font-sync font-black text-xs tracking-widest text-red-600 uppercase block">FUEL LEVEL (BUDGET)</label>
                 <div className="flex flex-wrap gap-4">
                   {['£6.5k', '£15k', '£25k+', 'UNLIMITED'].map((lvl) => (
                     <button
                        key={lvl}
                        type="button"
                        onClick={() => setFormData({...formData, budget: lvl})}
                        className={`cta-fill px-8 py-3 border font-mono text-sm transition-all duration-400 ${formData.budget === lvl ? 'is-active' : ''}`}
                     >
                       {lvl}
                     </button>
                   ))}
                 </div>
              </div>

              <MagneticButton className="w-full lg:w-auto h-20 text-xl">
                INITIATE THE BUILD <Send size={24} className="ml-4" />
              </MagneticButton>
            </form>
          </motion.div>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            className="h-[60vh] flex flex-col items-center justify-center text-center"
          >
            <div className="w-32 h-32 bg-red-600 flex items-center justify-center mb-8 animate-pulse">
                <CheckCircle size={64} />
            </div>
            <h1 className="text-6xl lg:text-9xl font-sync font-black uppercase mb-4">FORGE ACTIVE.</h1>
            <p className="text-2xl font-mono text-white/40 uppercase tracking-widest">TRANSMISSION RECEIVED. WE WILL CONTACT YOU SHORTLY.</p>
            <button 
                onClick={() => setSubmitted(false)}
                className="mt-12 font-sync font-bold text-red-600 hover:text-white transition-colors uppercase tracking-widest"
            >
                BACK TO TERMINAL
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Contact;