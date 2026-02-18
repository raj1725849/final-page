
import React from 'react';
import { motion } from 'framer-motion';
import SectionTag from './SectionTag';

const Principles: React.FC = () => {
  const rules = [
    "Build for the outcome, not the invoice.",
    "Automate repetition. Amplify creativity.",
    "Simple systems beat clever ones every time.",
    "If it breaks when we leave, we failed.",
    "Speed is a feature. Ship fast, improve faster.",
    "Small businesses deserve enterprise-grade intelligence.",
    "Charge fairly. Deliver more than you promised.",
    "No black boxes. Everything we build is yours.",
  ];

  return (
    <section className="px-6 md:px-12 py-24 md:py-32 border-t border-grey">
      <SectionTag label="[ 04 / 05 ] Our Principles" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-end">
        <h2 className="font-bebas text-[clamp(48px,6vw,88px)] leading-[0.92]">
          The laws<br />
          we <span className="font-serif italic text-amber">live</span><br />
          by.
        </h2>
        <p className="text-mid text-[13px] leading-[1.9] max-w-lg">
          Every agency has values on a wall. Ours live in every line of code and every decision we make. These aren't aspirational. They're operational.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-grey">
        {rules.map((rule, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="hover-trigger bg-black p-8 flex gap-6 items-start hover:bg-off-black border border-transparent hover:border-amber transition-all group"
          >
            <span className="text-amber text-[11px] font-mono mt-1">{(i+1).toString().padStart(3, '0')}</span>
            <span className="text-mid text-[12px] uppercase tracking-wider leading-relaxed group-hover:text-white transition-colors">{rule}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Principles;
