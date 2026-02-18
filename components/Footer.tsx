
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="px-6 md:px-12 py-12 md:py-20 border-t border-grey bg-black">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16">
        <div>
          <div className="font-bebas text-5xl tracking-[2px] mb-2">
            Affinior<span className="text-amber">AI</span>
          </div>
          <div className="text-[11px] text-mid tracking-[2px]">Automation for the bold.</div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-4 text-[12px] tracking-[2px] uppercase">
          <a href="#about" className="text-mid hover:text-amber transition-colors">About</a>
          <a href="#services" className="text-mid hover:text-amber transition-colors">Services</a>
          <a href="#how" className="text-mid hover:text-amber transition-colors">Process</a>
          <a href="mailto:visheshsrivastava1758@gmail.com" className="text-mid hover:text-amber transition-colors">visheshsrivastava1758@gmail.com</a>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-grey text-[11px] text-mid tracking-[1px]">
        <span>©2025 Affinior AI. All rights reserved.</span>
        <span className="text-amber uppercase font-bold">Built different.</span>
      </div>
    </footer>
  );
};

export default Footer;
