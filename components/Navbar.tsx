
import React from 'react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 md:px-12 py-6 flex items-center justify-between ${
        scrolled ? 'bg-black/90 backdrop-blur-md border-b border-grey py-4' : 'bg-transparent'
      }`}
    >
      <a href="#" className="font-bebas text-3xl tracking-[3px] text-white">
        Affinior<span className="text-amber">AI</span>
      </a>

      <div className="hidden md:flex items-center gap-10">
        <a href="#about" className="text-[11px] tracking-[2px] uppercase text-mid hover:text-amber transition-colors">About</a>
        <a href="#services" className="text-[11px] tracking-[2px] uppercase text-mid hover:text-amber transition-colors">Services</a>
        <a href="#how" className="text-[11px] tracking-[2px] uppercase text-mid hover:text-amber transition-colors">Process</a>
        <a href="#faq" className="text-[11px] tracking-[2px] uppercase text-mid hover:text-amber transition-colors">FAQ</a>
        <a 
          href="mailto:visheshsrivastava1758@gmail.com" 
          className="bg-amber text-black px-6 py-2.5 font-bold text-[11px] tracking-[2px] uppercase hover:bg-amber-dim transition-colors"
        >
          Hire Us
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
