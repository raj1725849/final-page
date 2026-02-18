
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 py-20 overflow-hidden text-center">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(245,166,35,0.08)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(245,166,35,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(245,166,35,0.04)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_30%,transparent_100%)]" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-7xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-amber text-[11px] tracking-[3px] mb-8 font-mono"
        >
          [ 01 / 05 ]
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-bebas text-[clamp(64px,11vw,160px)] leading-[0.88] tracking-[-2px] mb-10"
        >
          Automate<br />
          the <span className="font-serif italic text-amber lowercase">boring.</span><br />
          <span className="text-amber">Scale</span> the<br />
          brilliant.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="max-w-[640px] text-mid text-[13px] md:text-[15px] leading-[1.8] mb-12"
        >
          Affinior AI embeds inside small businesses like a turbocharger under the hood — killing the repetitive, amplifying the creative, and building intelligence that compounds over time.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col items-center gap-10 w-full"
        >
          <a 
            href="mailto:visheshsrivastava1758@gmail.com" 
            className="group inline-flex items-center gap-4 bg-amber text-black px-12 py-5 font-bold text-[12px] tracking-[2px] uppercase hover:bg-amber-dim transition-all"
          >
            Start automating
            <svg 
              className="w-5 h-5 transition-transform group-hover:translate-x-1.5" 
              viewBox="0 0 20 20" fill="none"
            >
              <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <div className="flex flex-col items-center">
            <div className="font-bebas text-6xl text-amber leading-none">10×</div>
            <div className="text-[10px] tracking-[2px] text-mid uppercase mt-2">Output, same headcount</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
