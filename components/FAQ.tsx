
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTag from './SectionTag';

const FAQItem: React.FC<{ q: string; a: string; isOpen: boolean; onToggle: () => void }> = ({ q, a, isOpen, onToggle }) => {
  return (
    <div className="border-b border-grey hover-trigger">
      <button 
        onClick={onToggle}
        className="w-full py-8 flex justify-between items-center text-left hover:text-amber transition-colors group"
      >
        <span className="text-sm md:text-base tracking-wide">{q}</span>
        <span className={`text-2xl text-amber transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>+</span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <p className="text-mid text-[13px] leading-[1.9] pb-8 max-w-2xl">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "How much does it cost?", a: "Pricing depends entirely on scope and complexity. Think anywhere from a few hundred dollars for a targeted automation sprint to several thousand for a full-stack AI buildout. We'll give you a straight number after our first call." },
    { q: "Do I need to be technical?", a: "Not even a little. We handle everything — the technical architecture, the building, testing, and handoff. We explain everything in plain English." },
    { q: "What tools do you work with?", a: "We work with the tools you already use — Zapier, Make, n8n, OpenAI, Notion, Airtable, HubSpot, Shopify, and dozens more. We meet your stack where it is." },
    { q: "How long until I see results?", a: "Most clients see their first automation live within two weeks. Real, tangible time savings within the first sprint. No months of discovery — we move fast." },
    { q: "What if it doesn't work for my business?", a: "We won't take you on if we don't think we can create real value. If at any point the engagement isn't working, we'll tell you. No long-term contracts." },
  ];

  return (
    <section id="faq" className="bg-off-black px-6 md:px-12 py-24 md:py-32">
      <SectionTag label="[ 05 / 05 ] FAQ" />
      <h2 className="font-bebas text-[clamp(48px,6vw,88px)] leading-[0.92] mb-12">
        You've got<br />
        <span className="font-serif italic text-amber">questions.</span>
      </h2>
      
      <div className="max-w-3xl">
        {faqs.map((faq, i) => (
          <FAQItem 
            key={i}
            q={faq.q}
            a={faq.a}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
