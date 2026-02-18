
import React from 'react';
import { motion } from 'framer-motion';
import SectionTag from './SectionTag';

const Process: React.FC = () => {
  const steps = [
    { n: '01', title: 'Diagnose the Chaos', body: 'We spend the first week inside your operations. Every repetitive task, manual process, and bottleneck gets documented.' },
    { n: '02', title: 'Build in Sprints', body: 'Two-week sprints. One problem at a time. We build one thing brilliantly, ship it, see it work, then move to the next.' },
    // Use double quotes for the string to avoid escaping issues with the single quote in "don't" which caused shorthand property errors
    { n: '03', title: 'Hand You the Keys', body: "Every automation we build, you own. Full documentation, full handoff. We don't hold your systems hostage." },
  ];

  return (
    <section id="how" className="px-6 md:px-12 py-24 md:py-32">
      <SectionTag label="[ 03 / 05 ] The Process" />
      <h2 className="font-bebas text-[clamp(48px,7vw,100px)] leading-[0.9] mb-20">
        Not a<br />
        black<br />
        <span className="font-serif italic text-amber">box.</span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1px] bg-grey">
        {steps.map((step, i) => (
          <motion.div 
            key={step.n}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="hover-trigger bg-black p-10 relative group min-h-[320px] flex flex-col justify-end"
          >
            <div className="absolute top-6 right-8 font-bebas text-[100px] text-grey/40 group-hover:text-amber/20 transition-colors leading-none pointer-events-none">
              {step.n}
            </div>
            <h3 className="font-serif italic text-2xl text-white mb-4 relative z-10">{step.title}</h3>
            <p className="text-mid text-[12px] Heritage leading-[1.9] relative z-10">{step.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Process;
