
import React from 'react';
import { motion } from 'framer-motion';
import SectionTag from './SectionTag';

const Services: React.FC = () => {
  const services = [
    { id: '001', icon: '⚡', title: 'Workflow Automation', desc: 'Kill the copy-paste. Eliminate the spreadsheet hell. We map your existing workflows and rebuild them as automated pipelines.' },
    { id: '002', icon: '🤖', title: 'AI Chatbots & Agents', desc: 'Custom AI agents that handle customer inquiries, qualify leads, book appointments, and answer FAQs automatically.' },
    { id: '003', icon: '📊', title: 'Data & Reporting', desc: 'Live dashboards that pull from every tool you use. insights arrive before you ask for them.' },
    { id: '004', icon: '✉️', title: 'AI-Powered Outreach', desc: 'Personalized email sequences, follow-up cadences, and lead nurturing — all running automatically.' },
    { id: '005', icon: '🔗', title: 'Systems Integration', desc: 'Your tools should talk to each other. We connect your stack into one breathing, intelligent system.' },
    { id: '006', icon: '🧠', title: 'Custom AI Strategy', desc: 'Not sure where to start? We audit your business and identify the highest-leverage automation opportunities.' },
  ];

  return (
    <section id="services" className="bg-off-black px-6 md:px-12 py-24 md:py-32">
      <SectionTag label="[ 02 / 05 ] What We Build" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-end">
        <h2 className="font-bebas text-[clamp(48px,6vw,88px)] leading-[0.92]">
          We build<br />
          <span className="font-serif italic text-amber">machines</span><br />
          that work<br />
          while you sleep.
        </h2>
        <p className="text-mid text-[13px] leading-[1.9] max-w-lg">
          Every service we offer has one north star: more output, less manual effort. We don't sell subscriptions to dashboards you'll never open. We build things that actually run your business.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-grey">
        {services.map((s, i) => (
          <motion.div 
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="hover-trigger bg-off-black p-10 relative group overflow-hidden"
          >
            <div className="absolute bottom-0 left-0 right-0 h-0 bg-amber transition-all duration-500 group-hover:h-1" />
            <div className="text-[11px] tracking-[3px] text-amber mb-8 font-mono">{s.id}</div>
            <div className="text-4xl mb-6">{s.icon}</div>
            <h3 className="font-bebas text-3xl tracking-[1px] mb-4 group-hover:text-amber transition-colors">{s.title}</h3>
            <p className="text-mid text-[12px] leading-[1.9]">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
