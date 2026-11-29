import React from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  size?: number;
}

/**
 * Clean editorial paper surface container (no neon radial AI-slop glow).
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor: _spotlightColor,
  size: _size,
  ...props
}) => {
  return (
    <div
      className={`group relative overflow-hidden transition-colors duration-300 ${className}`}
      {...props}
    >
      <div className="relative z-0 h-full w-full">{children}</div>
    </div>
  );
};
