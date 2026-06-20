import React from 'react';

export default function Logo({ className = "w-8 h-8", animated = true }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${animated ? 'hover:rotate-12 transition-transform duration-500' : ''}`}
    >
      <defs>
        {/* Cyan to blue gradient matching the logo */}
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f5d4" /> {/* Cyan */}
          <stop offset="50%" stopColor="#3b82f6" /> {/* Medium Blue */}
          <stop offset="100%" stopColor="#1e3a8a" /> {/* Deep Blue */}
        </linearGradient>
        
        {/* Single swirl loop with a node circle */}
        <g id="swirl-loop">
          <path 
            d="M50,14 C66,14 78,25 78,44 C78,57 68,68 54,73 C48,75 42,72 38,65 C34,58 36,50 42,46 C48,42 52,34 49,22" 
            stroke="url(#logo-gradient)" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
            opacity="0.85"
          />
          {/* Node dot on the curve */}
          <circle 
            cx="78" 
            cy="44" 
            r="2.5" 
            fill="#00f5d4" 
            className="shadow-[0_0_8px_rgba(0,245,212,0.8)]"
          />
          {/* Inner node dot */}
          <circle 
            cx="42" 
            cy="46" 
            r="2" 
            fill="#3b82f6" 
          />
        </g>
      </defs>

      {/* 5-fold rotational symmetry */}
      <g>
        <use href="#swirl-loop" transform="rotate(0 50 50)" />
        <use href="#swirl-loop" transform="rotate(72 50 50)" />
        <use href="#swirl-loop" transform="rotate(144 50 50)" />
        <use href="#swirl-loop" transform="rotate(216 50 50)" />
        <use href="#swirl-loop" transform="rotate(288 50 50)" />
      </g>
      
      {/* Central core subtle glow dot */}
      <circle cx="50" cy="50" r="3" fill="url(#logo-gradient)" opacity="0.3" />
    </svg>
  );
}
