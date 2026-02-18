
import React from 'react';
import { motion } from 'framer-motion';

interface SectionTagProps {
  label: string;
}

const SectionTag: React.FC<SectionTagProps> = ({ label }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 mb-8"
    >
      <div className="h-[1px] w-8 bg-amber" />
      <span className="text-[10px] tracking-[4px] text-amber uppercase font-mono">
        {label}
      </span>
    </motion.div>
  );
};

export default SectionTag;
