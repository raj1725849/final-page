
import React from 'react';

const Marquee: React.FC = () => {
  const items = [
    "AI AUTOMATION", "WORKFLOW DESIGN", "SMALL BUSINESS GROWTH", "INTELLIGENT SYSTEMS", "NO-CODE PIPELINES", "AFFINIOR AI"
  ];

  return (
    <div className="bg-off-black border-y border-grey py-4 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-20 items-center px-10">
            {items.map((item, idx) => (
              <span key={idx} className="font-bebas text-lg tracking-[4px] text-mid flex items-center gap-10">
                {item}
                <span className="text-amber">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
