import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ContactModal from './ContactModal';

const CTA: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="bg-amber px-6 md:px-12 py-24 md:py-32 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(rgba(0,0,0,1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,1)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div>
          <div className="text-[11px] tracking-[3px] text-black/50 mb-4 font-mono uppercase">Ready to automate?</div>
          <h2 className="font-bebas text-[clamp(48px,8vw,100px)] leading-[0.9] text-black">
            Let's build<br />
            your <span className="font-serif italic">edge.</span>
          </h2>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsModalOpen(true)}
          className="bg-black text-amber px-12 py-6 font-bold text-[13px] tracking-[2px] uppercase flex items-center gap-4 group"
        >
          Start Project
          <svg
            className="w-5 h-5 transition-transform group-hover:translate-x-1.5"
            viewBox="0 0 20 20" fill="none"
          >
            <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default CTA;
