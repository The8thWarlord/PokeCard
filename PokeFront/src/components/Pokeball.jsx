import React from 'react';

export const Pokeball = ({
  size = 24,
  color = 'currentColor',
  strokeWidth = 2,
  className = '',
  ...props
}) => {
  return (
    <svg
      xmlns="http://w3.org"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Outer Shell */}
      <circle cx="12" cy="12" r="10" />
      
      {/* Center Button Outer Ring */}
      <circle cx="12" cy="12" r="2.5" />
      
      {/* Center Button Inner Ring */}
      <circle cx="12" cy="12" r="0.5" fill={color} />
      
      {/* Left Horizontal Dividing Line */}
      <line x1="2" y1="12" x2="9.5" y2="12" />
      
      {/* Right Horizontal Dividing Line */}
      <line x1="14.5" y1="12" x2="22" y2="12" />
    </svg>
  );
};

export default Pokeball;
