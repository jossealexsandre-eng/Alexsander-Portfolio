import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  number: string;
  label: string;
  title?: string;
  description?: string;
  className?: string;
  align?: 'left' | 'between';
  extraRight?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  label,
  title,
  description,
  className = '',
  align = 'left',
  extraRight,
}) => {
  return (
    <div className={`mb-8 md:mb-12 ${className}`}>
      {/* Editorial Number & Label with Hairline Rule */}
      <div className="flex items-center space-x-4 mb-3">
        <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase shrink-0 font-medium">
          {number} / {label}
        </span>
        <div className="flex-1 h-[1px] bg-[#E3DDD3] dark:bg-white/10" />
      </div>

      {/* Main Heading & Description */}
      {title && (
        <div
          className={`flex flex-col ${
            align === 'between'
              ? 'md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E3DDD3] dark:border-white/10'
              : 'space-y-3'
          }`}
        >
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] uppercase leading-[1.02]"
          >
            {title}
          </motion.h2>

          {description && (
            <p className="text-sm md:text-[15px] text-[#77716E] dark:text-[#A8A29E] max-w-md leading-relaxed">
              {description}
            </p>
          )}

          {extraRight && <div className="mt-3 md:mt-0">{extraRight}</div>}
        </div>
      )}
    </div>
  );
};
