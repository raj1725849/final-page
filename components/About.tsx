
import React from 'react';
import { motion } from 'framer-motion';
import SectionTag from './SectionTag';

const About: React.FC = () => {
  const stats = [
    { n: "80%", l: "Tasks we automate away" },
    { n: "2wk", l: "Avg. time to first result" },
    { n: "3mo", l: "Minimum engagement" },
    { n: "∞", l: "ROI ceiling" },
  ];

  return (
    <section id="about" className="px-6 md:px-12 py-24 md:py-32">
      <SectionTag label="About Affinior AI" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-bebas text-[clamp(48px,6vw,88px)] leading-[0.92] tracking-[-1px] mb-12">
            Big tech<br />
            energy. <span className="font-serif italic text-amber">Small</span><br />
            business<br />
            budget.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="hover-trigger border border-grey p-6 hover:border-amber transition-colors group"
              >
                <div className="font-bebas text-5xl text-amber leading-none mb-1 group-hover:scale-105 transition-transform origin-left">
                  {stat.n}
                </div>
                <div className="text-[11px] tracking-[2px] text-mid uppercase">{stat.l}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 text-[14px] leading-[2] text-mid"
        >
          <p>Fortune 500 companies have entire AI departments. They have data engineers, ML specialists, automation architects. They spend millions to gain an edge you didn't think you could have.</p>
          <p>We give small businesses that same edge — without the enterprise price tag, the bloated contracts, or the 9-month implementation timeline.</p>
          <p>Affinior AI is a fully-embedded AI & automation partner. We get inside your operations, find the friction, and systematically destroy it with intelligent automation that keeps working long after we're gone.</p>
          <p className="text-amber mt-8 font-bold">We don't just consult. We build. We deploy. We hand you the keys.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
