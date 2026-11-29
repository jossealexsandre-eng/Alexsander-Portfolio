import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export interface ThemeToggleProps {
  className?: string;
  showLabels?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', showLabels = false }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`inline-flex items-center space-x-2 ${className}`}>
      {showLabels && (
        <span className="text-[10px] font-mono tracking-widest uppercase text-[#77716E] dark:text-[#A8A29E] select-none">
          {isDark ? 'DARK' : 'LIGHT'}
        </span>
      )}

      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        onClick={toggleTheme}
        data-cursor="THEME"
        className={`relative inline-flex h-7 w-14 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] select-none ${
          isDark
            ? 'bg-[#231F1D] border border-white/20'
            : 'bg-[#EFE9DF] border border-[#171412]/20'
        }`}
      >
        {/* Track Icons: Sun on left, Moon on right */}
        <div className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none">
          <Sun
            aria-hidden="true"
            className={`w-3.5 h-3.5 transition-opacity duration-200 ${
              isDark ? 'opacity-35 text-[#A8A29E]' : 'opacity-90 text-[#FF4829]'
            }`}
          />
          <Moon
            aria-hidden="true"
            className={`w-3.5 h-3.5 transition-opacity duration-200 ${
              isDark ? 'opacity-95 text-[#FF4829]' : 'opacity-35 text-[#77716E]'
            }`}
          />
        </div>

        {/* Sliding Thumb Knob with Spring Animation */}
        <motion.div
          animate={{ x: isDark ? 28 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={`relative z-10 flex h-5.5 w-5.5 items-center justify-center rounded-full shadow-xs transition-colors duration-200 ${
            isDark
              ? 'bg-[#171412] border border-[#FF4829]/50 text-[#FF4829]'
              : 'bg-[#FBF9F5] border border-[#171412]/15 text-[#FF4829]'
          }`}
        >
          {isDark ? (
            <Moon aria-hidden="true" className="w-3 h-3 text-[#FF4829]" />
          ) : (
            <Sun aria-hidden="true" className="w-3 h-3 text-[#FF4829]" />
          )}
        </motion.div>
      </button>
    </div>
  );
};

export default ThemeToggle;
