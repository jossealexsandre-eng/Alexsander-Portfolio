import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      id="scroll-progress-container"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-[#E3DDD3]/50 dark:bg-white/10 overflow-hidden"
    >
      <motion.div
        id="scroll-progress-bar"
        style={{ scaleX }}
        className="w-full h-full bg-[#FF4829] origin-left"
      />
    </div>
  );
};
