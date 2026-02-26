
import React from 'react';
import { motion } from 'framer-motion';
import SectionTag from './SectionTag';

const Services: React.FC = () => {
  const services = [
    {
      id: '001',
      icon: '⚡',
      title: 'Workflow Automation',
      headline: <>Kill the <span className="font-serif italic text-amber lowercase">repetition.</span></>,
      desc: 'We map every manual task inside your business and rebuild it as an automated pipeline that runs 24/7 without supervision or hand-holding.',
      stat: 'Save 15+ hrs/week',
      statLabel: 'Per employee',
    },
    {
      id: '002',
      icon: '🤖',
      title: 'AI Chatbots & Agents',
      headline: <>Your team, <span className="font-serif italic text-amber lowercase">multiplied.</span></>,
      desc: 'Custom AI agents that handle customer inquiries, qualify leads, book appointments and answer FAQs — so your real team focuses only on what moves the needle.',
      stat: '80%',
      statLabel: 'Queries handled automatically',
    },
    {
      id: '003',
      icon: '📊',
      title: 'Data & Reporting',
      headline: <>Answers before <span className="font-serif italic text-amber lowercase">you ask.</span></>,
      desc: 'Live dashboards that pull from every tool you use. Stop building reports manually. We wire your data so insights arrive in real time.',
      stat: 'Zero',
      statLabel: 'Manual reporting',
    },
    {
      id: '004',
      icon: '✉️',
      title: 'AI-Powered Outreach',
      headline: <>Sell while <span className="font-serif italic text-amber lowercase">you sleep.</span></>,
      desc: 'Personalized email sequences, follow-up cadences and lead nurturing — all automated. Your CRM becomes a revenue engine, not a contact list.',
      stat: '3×',
      statLabel: 'More touchpoints',
    },
    {
      id: '005',
      icon: '🔗',
      title: 'Systems Integration',
      headline: <>One system. <span className="font-serif italic text-amber lowercase">Zero chaos.</span></>,
      desc: 'We connect your entire stack — CRM, accounting, ecommerce, scheduling — into one breathing, intelligent system where everything talks to everything else.',
      stat: '2 Weeks',
      statLabel: 'To connect all tools',
    },
    {
      id: '006',
      icon: '🧠',
      title: 'Custom AI Strategy',
      headline: <>Your <span className="font-serif italic text-amber lowercase">unfair</span> advantage.</>,
      desc: 'Not sure where to start? We audit your operations, find the highest-leverage opportunities, and build a prioritized AI roadmap that actually makes sense for your business size and budget.',
      stat: 'Week 1',
      statLabel: 'ROI identified',
    },
  ];

  return (
    <section id="services" className="bg-[#0D0D0D] py-[120px] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-20">
        <SectionTag label="[ 02 / 05 ] What We Build" />
      </div>

      <div className="flex flex-col w-full">
        {services.map((service, index) => {
          const isEven = index % 2 === 1;

          return (
            <div key={service.id} className="w-full relative">
              {/* Divider */}
              {index > 0 && <div className="w-full h-[1px] bg-[#2A2A2A]" />}

              <div className={`max-w-[1400px] mx-auto px-6 md:px-12 py-20 flex flex-col min-[900px]:flex-row items-center gap-12 min-[900px]:gap-24 ${isEven ? 'min-[900px]:flex-row-reverse' : ''}`}>

                {/* Visual / Card Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
                  className="w-full min-[900px]:w-1/2"
                >
                  <div className="group relative bg-[#111111] border border-[#2A2A2A] hover:border-amber min-h-[420px] flex flex-col justify-between p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_-10px_rgba(245,166,35,0.1)] overflow-hidden">

                    {/* Top Left Number */}
                    <div className="font-mono text-[11px] text-amber tracking-[3px]">
                      {service.id}
                    </div>

                    {/* Centered Icon */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-[64px] grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110">
                        {service.icon}
                      </div>
                    </div>

                    {/* Bottom Title & Border */}
                    <div className="relative z-10 mt-auto">
                      <h3 className="font-bebas text-[48px] text-[#F0EDE8] tracking-[1px] leading-none mb-4">
                        {service.title}
                      </h3>
                      <div className="w-full h-[3px] bg-amber transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500" />
                    </div>
                  </div>
                </motion.div>

                {/* Text Content Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
                  className="w-full min-[900px]:w-1/2 flex flex-col justify-center"
                >
                  <div className="min-[900px]:py-16 min-[900px]:px-12">
                    {/* Service Tag */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-8 h-[1px] bg-amber" />
                      <span className="font-mono text-[10px] text-amber tracking-[4px]">
                        {service.id}
                      </span>
                    </div>

                    {/* Headline */}
                    <h2 className="font-bebas text-[56px] lg:text-[72px] leading-[0.9] text-[#F0EDE8] mb-8">
                      {service.headline}
                    </h2>

                    {/* Description */}
                    <p className="font-mono text-[13px] leading-[1.9] text-[#666666] mb-10 max-w-md">
                      {service.desc}
                    </p>

                    {/* Stat */}
                    <div className="mb-10">
                      <div className="font-bebas text-[28px] text-amber leading-none mb-1">
                        {service.stat}
                      </div>
                      <div className="font-mono text-[10px] text-[#444444] uppercase tracking-wider">
                        {service.statLabel}
                      </div>
                    </div>

                    {/* CTA */}
                    <a
                      href="mailto:visheshsrivastava1758@gmail.com"
                      className="group inline-flex items-center gap-2 font-mono text-[12px] text-amber hover:underline"
                    >
                      See how it works
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </a>
                  </div>
                </motion.div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
