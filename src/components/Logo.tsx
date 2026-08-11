import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-8 h-8", size }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 500 500" 
      fill="none"
      className={className}
      style={size ? { width: size, height: size } : undefined}
    >
      <defs>
        <mask id="component-logo-slot-mask">
          <rect x="0" y="0" width="500" height="500" fill="white" />
          <rect x="138" y="238" width="68" height="18" rx="9" fill="black" />
        </mask>
      </defs>
      <g fill="#FFC800">
        {/* Main Block */}
        <rect x="94" y="138" width="164" height="224" rx="26" mask="url(#component-logo-slot-mask)" />
        
        {/* Bottom Connecting Arc Sweep */}
        <path d="M 175 362 H 240 C 335 362 398 300 406 220 C 392 280 330 330 240 330 H 175 Z" />
        
        {/* Wireless Signal Central Dot */}
        <circle cx="296" cy="252" r="21" />
        
        {/* Concentric Signal Wave 1 */}
        <path d="M 334 204 A 52 52 0 0 1 362 286" stroke="#FFC800" strokeWidth="22" strokeLinecap="round" fill="none" />
        
        {/* Concentric Signal Wave 2 */}
        <path d="M 364 160 A 96 96 0 0 1 408 302" stroke="#FFC800" strokeWidth="26" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
};
