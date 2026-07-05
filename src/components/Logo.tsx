import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "w-10 h-10" }: LogoProps) {
  return (
    <div className={`shrink-0 ${className}`} id="banuart-brand-logo">
      <svg 
        viewBox="0 0 120 120" 
        className="w-full h-full text-current" 
        fill="currentColor" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer border */}
        <rect x="6" y="6" width="108" height="108" fill="none" stroke="currentColor" strokeWidth="7" />
        
        {/* Chimney on left */}
        <rect x="25" y="24" width="9" height="12" fill="currentColor" />
        
        {/* Roof outer triangle */}
        <polygon points="15,40 60,18 105,40 95,40 60,22 25,40" fill="currentColor" />
        
        {/* Under-roof A-frame truss structure */}
        <polygon points="40,40 60,29 80,40" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="60" y1="29" x2="60" y2="40" stroke="currentColor" strokeWidth="2.5" />
        
        {/* Text BaNuArt */}
        <text 
          x="60" 
          y="68" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontSize="14.5" 
          fontWeight="900" 
          textAnchor="middle" 
          letterSpacing="0.25" 
          fill="currentColor"
        >
          BaNuArt
        </text>
        
        {/* Brick wall pattern at the bottom */}
        {/* Horizontal separator lines */}
        <line x1="12" y1="78" x2="108" y2="78" stroke="currentColor" strokeWidth="3.5" />
        <line x1="12" y1="88" x2="108" y2="88" stroke="currentColor" strokeWidth="3.5" />
        <line x1="12" y1="98" x2="108" y2="98" stroke="currentColor" strokeWidth="3.5" />
        <line x1="12" y1="108" x2="108" y2="108" stroke="currentColor" strokeWidth="3.5" />
        
        {/* Row 1 (y=78 to 88) Verticals */}
        <line x1="36" y1="78" x2="36" y2="88" stroke="currentColor" strokeWidth="3.5" />
        <line x1="60" y1="78" x2="60" y2="88" stroke="currentColor" strokeWidth="3.5" />
        <line x1="84" y1="78" x2="84" y2="88" stroke="currentColor" strokeWidth="3.5" />
        
        {/* Row 2 (y=88 to 98) Staggered Verticals */}
        <line x1="24" y1="88" x2="24" y2="98" stroke="currentColor" strokeWidth="3.5" />
        <line x1="48" y1="88" x2="48" y2="98" stroke="currentColor" strokeWidth="3.5" />
        <line x1="72" y1="88" x2="72" y2="98" stroke="currentColor" strokeWidth="3.5" />
        <line x1="96" y1="88" x2="96" y2="98" stroke="currentColor" strokeWidth="3.5" />

        {/* Row 3 (y=98 to 108) Verticals */}
        <line x1="36" y1="98" x2="36" y2="108" stroke="currentColor" strokeWidth="3.5" />
        <line x1="60" y1="98" x2="60" y2="108" stroke="currentColor" strokeWidth="3.5" />
        <line x1="84" y1="98" x2="84" y2="108" stroke="currentColor" strokeWidth="3.5" />
      </svg>
    </div>
  );
}
