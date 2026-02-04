import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-[#D6EAFE] overflow-hidden">
      {/* 1. Main Radial Gradient - Bright center, cool blue edges to match the photo's vignette effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_#ffffff_0%,_#D6EAFE_50%,_#BFDBFE_100%)]" />

      {/* 2. SVG Flow Lines - Recreating the swooping "fiber optic" curves from the reference */}
      <svg className="absolute inset-0 w-full h-full opacity-80 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 1440 900">
        <defs>
          <linearGradient id="line-gradient-left" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="40%" stopColor="white" stopOpacity="0.6" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="line-gradient-right" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="40%" stopColor="white" stopOpacity="0.6" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <filter id="soft-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Left flowing stream - converging towards center/top */}
        <g filter="url(#soft-glow)">
          <path d="M-100,800 C200,700 400,500 720,400 S1200,100 1540,50" stroke="url(#line-gradient-left)" strokeWidth="1.5" fill="none" className="animate-[pulse_6s_ease-in-out_infinite]" />
          <path d="M-100,850 C250,750 450,550 720,450 S1150,150 1540,100" stroke="url(#line-gradient-left)" strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M-100,900 C300,800 500,600 720,500 S1100,200 1540,150" stroke="url(#line-gradient-left)" strokeWidth="1" fill="none" opacity="0.5" />
        </g>

        {/* Right flowing stream - mirrored convergence */}
        <g filter="url(#soft-glow)">
           <path d="M1540,800 C1240,700 1040,500 720,400 S240,100 -100,50" stroke="url(#line-gradient-right)" strokeWidth="1.5" fill="none" className="animate-[pulse_7s_ease-in-out_infinite]" />
           <path d="M1540,850 C1190,750 990,550 720,450 S290,150 -100,100" stroke="url(#line-gradient-right)" strokeWidth="2" fill="none" opacity="0.7" />
           <path d="M1540,900 C1140,800 940,600 720,500 S340,200 -100,150" stroke="url(#line-gradient-right)" strokeWidth="1" fill="none" opacity="0.5" />
        </g>
        
        {/* Subtle center arcs for depth */}
        <path d="M0,600 Q720,300 1440,600" stroke="white" strokeWidth="0.5" fill="none" opacity="0.2" />
      </svg>

      {/* 3. Floating Sparkles/Particles - matching the magical dust on the photo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[25%] left-[15%] w-1 h-1 bg-white rounded-full shadow-[0_0_8px_white] animate-[pulse_3s_infinite]" />
        <div className="absolute top-[35%] right-[20%] w-1.5 h-1.5 bg-blue-50 rounded-full shadow-[0_0_12px_rgba(255,255,255,0.9)] animate-[pulse_4s_infinite]" />
        <div className="absolute bottom-[20%] left-[25%] w-1 h-1 bg-white/60 rounded-full blur-[0.5px]" />
        <div className="absolute top-[15%] right-[40%] w-1 h-1 bg-white rounded-full opacity-70" />
        <div className="absolute top-[55%] left-[8%] w-2 h-2 bg-blue-100 rounded-full blur-[2px] opacity-50" />
        <div className="absolute bottom-[40%] right-[10%] w-1 h-1 bg-white rounded-full shadow-[0_0_6px_white] animate-[ping_5s_infinite]" />
      </div>

      {/* 4. Overlay for content readability (very subtle) */}
      <div className="absolute inset-0 bg-white/10 pointer-events-none mix-blend-overlay" />
    </div>
  );
};

export default Background;