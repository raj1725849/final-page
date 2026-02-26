import React, { useState } from 'react';
import ContactModal from './ContactModal';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 md:px-12 py-6 flex items-center justify-between ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-grey py-4' : 'bg-transparent'
          }`}
      >
        {/* ── Logo ── */}
        <a href="#" className="flex items-center" aria-label="Affinior Home">
          <svg width="180" height="48" viewBox="0 0 220 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Arc (wifi signal) above A */}
            <path d="M30 10 Q38 2 46 10" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            {/* Dot above arc */}
            <circle cx="38" cy="6" r="2.2" fill="white" />
            {/* Left leg of A */}
            <path d="M18 52 L38 14 L58 52" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Inner notch (no fill) — clean look */}
            <path d="M26 40 L50 40" stroke="none" />
            {/* Golden crossbar */}
            <line x1="14" y1="40" x2="62" y2="40" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round" />
            {/* AFFINIOR wordmark */}
            <text
              x="76" y="42"
              fontFamily="'Bebas Neue', 'Arial Narrow', sans-serif"
              fontSize="28"
              letterSpacing="5"
              fill="white"
            >AFFINIOR</text>
          </svg>
        </a>

        <div className="hidden md:flex items-center gap-10">
          <a href="#about" className="text-[11px] tracking-[2px] uppercase text-mid hover:text-amber transition-colors">About</a>
          <a href="#services" className="text-[11px] tracking-[2px] uppercase text-mid hover:text-amber transition-colors">Services</a>
          <a href="#how" className="text-[11px] tracking-[2px] uppercase text-mid hover:text-amber transition-colors">Process</a>
          <a href="#faq" className="text-[11px] tracking-[2px] uppercase text-mid hover:text-amber transition-colors">FAQ</a>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-amber text-black px-6 py-2.5 font-bold text-[11px] tracking-[2px] uppercase hover:bg-amber-dim transition-colors"
          >
            Hire Us
          </button>
        </div>
      </nav>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Navbar;
