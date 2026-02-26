
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="px-6 md:px-12 py-12 md:py-20 border-t border-grey bg-black">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16">
        <div>
          <a href="#" aria-label="Affinior Home">
            <svg width="180" height="48" viewBox="0 0 220 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M30 10 Q38 2 46 10" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              <circle cx="38" cy="6" r="2.2" fill="white" />
              <path d="M18 52 L38 14 L58 52" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="14" y1="40" x2="62" y2="40" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round" />
              <text x="76" y="42" fontFamily="'Bebas Neue', 'Arial Narrow', sans-serif" fontSize="28" letterSpacing="5" fill="white">AFFINIOR</text>
            </svg>
          </a>
          <div className="text-[11px] text-mid tracking-[2px] mt-3">Automation for the bold.</div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-4 text-[12px] tracking-[2px] uppercase">
          <a href="#about" className="text-mid hover:text-amber transition-colors">About</a>
          <a href="#services" className="text-mid hover:text-amber transition-colors">Services</a>
          <a href="#how" className="text-mid hover:text-amber transition-colors">Process</a>
          <a href="mailto:visheshsrivastava1758@gmail.com" className="text-mid hover:text-amber transition-colors normal-case">visheshsrivastava1758@gmail.com</a>
          <a href="tel:+918960400631" className="text-mid hover:text-amber transition-colors normal-case">+91 8960400631</a>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-grey text-[11px] text-mid tracking-[1px]">
        <span>©2025 Affinior AI. All rights reserved.</span>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/vishesh-srivastavaa/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="group flex items-center gap-2 text-mid hover:text-amber transition-colors"
        >
          <svg
            width="18" height="18" viewBox="0 0 24 24" fill="currentColor"
            className="transition-colors"
          >
            <path d="M20.447 20.452H17.21v-5.569c0-1.328-.025-3.037-1.85-3.037-1.851 0-2.135 1.445-2.135 2.939v5.667H9.99V9h3.114v1.561h.046c.434-.823 1.494-1.69 3.074-1.69 3.287 0 3.893 2.164 3.893 4.979v6.602zM5.337 7.433a1.807 1.807 0 1 1 0-3.614 1.807 1.807 0 0 1 0 3.614zm1.56 13.019H3.776V9h3.121v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          <span className="text-[11px] tracking-[2px] uppercase group-hover:text-amber transition-colors">LinkedIn</span>
        </a>

        <span className="text-amber uppercase font-bold">Built different.</span>
      </div>
    </footer>
  );
};

export default Footer;
