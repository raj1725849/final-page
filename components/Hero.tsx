
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import ContactModal from './ContactModal';

const Hero: React.FC = () => {
  const splineContainerRef = useRef<HTMLDivElement>(null);
  const [iframeVisible, setIframeVisible] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lazy-mount the iframe only when it enters the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIframeVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    if (splineContainerRef.current) observer.observe(splineContainerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-black"
      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center' }}
    >
      {/* ─── LEFT COLUMN — Hero text ─── */}
      <div className="relative z-10 flex flex-col items-start justify-center px-8 md:px-16 py-24">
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
          className="font-bebas text-[clamp(52px,7vw,130px)] leading-[0.88] tracking-[-2px] mb-10 text-left"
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
          className="max-w-[480px] text-mid text-[13px] md:text-[15px] leading-[1.8] mb-12 text-left"
        >
          Affinior AI embeds inside small businesses like a turbocharger under the hood — killing
          the repetitive, amplifying the creative, and building intelligence that compounds over time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col items-start gap-10"
        >
          <button
            onClick={() => setIsModalOpen(true)}
            className="group inline-flex items-center gap-4 bg-amber text-black px-12 py-5 font-bold text-[12px] tracking-[2px] uppercase hover:bg-amber-dim transition-all"
          >
            Start automating
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1.5" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex flex-col items-start">
            <div className="font-bebas text-6xl text-amber leading-none">10×</div>
            <div className="text-[10px] tracking-[2px] text-mid uppercase mt-2">Output, same headcount</div>
          </div>
        </motion.div>
      </div>

      {/* ─── RIGHT COLUMN — Spline Cyber Mannequin ─── */}
      <div
        ref={splineContainerRef}
        className="relative w-full h-full"
        style={{ minHeight: '100vh' }}
      >
        {/* Loading skeleton */}
        {!splineLoaded && (
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(160deg, #0d0d0d 0%, #1a1200 60%, #0d0d0d 100%)',
            }}
          />
        )}

        {/* Spline iframe — only rendered when in view */}
        {iframeVisible && (
          <iframe
            src="https://my.spline.design/cybermannequin-YIbH3iViZ6TuIcRhM0588yDY/"
            title="Cyber Mannequin 3D"
            loading="lazy"
            onLoad={() => setSplineLoaded(true)}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 'none',
              background: 'transparent',
              opacity: splineLoaded ? 1 : 0,
              transition: 'opacity 1s ease',
            }}
            allow="autoplay"
          />
        )}

        {/* Left edge fade — blends mannequin into left text panel */}
        <div
          className="absolute inset-y-0 left-0 w-32 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to right, #080808 0%, transparent 100%)',
          }}
        />
        {/* Bottom fade — blends into next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
          }}
        />
        {/* Subtle amber glow */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'radial-gradient(ellipse at 60% 40%, rgba(245,166,35,0.05) 0%, transparent 65%)',
          }}
        />
      </div>

      {/* Bottom fade across full width */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
        }}
      />

      {/* Mobile fallback: stack vertically */}
      <style>{`
        @media (max-width: 768px) {
          section {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto auto;
          }
          section > div:last-of-type {
            min-height: 60vh !important;
          }
        }
      `}</style>

      {/* Contact Modal */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default Hero;
