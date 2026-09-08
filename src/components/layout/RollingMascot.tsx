import React, { useState, useEffect, useRef } from 'react';

const QUOTES = [
  "Target acquired: scanning your RAM...",
  "Allocating 4GB pinned memory...",
  "Consuming cache lines...",
  "Btw, I use Arch 🐧",
  "Zero bank conflicts detected!",
  "Plumbing services arriving soon...",
  "ALL YOUR RAM ARE BELONG TO US",
  "Still the flyest mascot you'll ever see."
];

export const RollingMascot: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isBouncing, setIsBouncing] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      ticking = false;

      const guiContainer = document.getElementById('gui-scroll-container');
      const appRoot = document.querySelector('.min-h-screen') as HTMLElement | null;
      const docEl = document.documentElement;
      const body = document.body;

      const candidates = [
        guiContainer,
        appRoot,
        docEl,
        body
      ].filter((el): el is HTMLElement => !!el);

      let maxProgress = 0;
      let activeScrollTop = 0;

      // Evaluate scroll progress on each candidate against its own max scroll
      for (const el of candidates) {
        const elMax = el.scrollHeight - el.clientHeight;
        if (elMax > 5) {
          const p = Math.min(1, Math.max(0, el.scrollTop / elMax));
          if (p > maxProgress || el.scrollTop > activeScrollTop) {
            maxProgress = p;
            activeScrollTop = el.scrollTop;
          }
        }
      }

      // Also evaluate window scroll
      const windowScroll = window.scrollY || window.pageYOffset || 0;
      const windowMax = Math.max(1, (docEl.scrollHeight || body.scrollHeight) - window.innerHeight);
      if (windowScroll > 0) {
        const wp = Math.min(1, Math.max(0, windowScroll / windowMax));
        if (wp > maxProgress || windowScroll > activeScrollTop) {
          maxProgress = wp;
          activeScrollTop = windowScroll;
        }
      }

      setScrollProgress(maxProgress);
      setRotation(activeScrollTop * 0.75);

      if (!isHovered) {
        const idx = Math.min(
          QUOTES.length - 1,
          Math.floor(maxProgress * QUOTES.length)
        );
        setQuoteIndex(idx);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    // Attach listeners to every potential scrolling target with capture: true
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });

    const container = document.getElementById('gui-scroll-container');
    if (container) {
      container.addEventListener('scroll', onScroll, { passive: true });
    }

    // Polling fallback to guarantee continuous responsiveness
    const intervalId = setInterval(updateScroll, 50);

    updateScroll();

    return () => {
      window.removeEventListener('scroll', onScroll, true);
      document.removeEventListener('scroll', onScroll, true);
      if (container) {
        container.removeEventListener('scroll', onScroll);
      }
      clearInterval(intervalId);
    };
  }, [isHovered]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBouncing(true);
    setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    setTimeout(() => setIsBouncing(false), 600);
  };

  // RAM stolen calculation (0 to 16 GB)
  const ramStolen = (scrollProgress * 16).toFixed(1);

  return (
    <>
      {/* RIGHT SIDE: The Rolling Mascot & RAM Consumption Track */}
      <aside 
        ref={trackRef}
        className="fixed right-3 sm:right-6 lg:right-8 xl:right-12 top-24 bottom-20 w-12 z-40 hidden md:flex flex-col items-center select-none pointer-events-none"
      >
        {/* Memory Level Markers along the rail */}
        <div className="absolute right-14 top-0 text-[9px] font-mono uppercase text-white/30 tracking-widest pointer-events-none flex items-center gap-1.5">
          <span>0 GB</span>
          <span className="w-2 h-px bg-white/20" />
        </div>
        <div className="absolute right-14 top-1/4 text-[9px] font-mono uppercase text-white/30 tracking-widest pointer-events-none flex items-center gap-1.5">
          <span>4 GB</span>
          <span className="w-2 h-px bg-white/20" />
        </div>
        <div className="absolute right-14 top-2/4 text-[9px] font-mono uppercase text-white/30 tracking-widest pointer-events-none flex items-center gap-1.5">
          <span>8 GB</span>
          <span className="w-2 h-px bg-white/20" />
        </div>
        <div className="absolute right-14 top-3/4 text-[9px] font-mono uppercase text-white/30 tracking-widest pointer-events-none flex items-center gap-1.5">
          <span>12 GB</span>
          <span className="w-2 h-px bg-white/20" />
        </div>
        <div className="absolute right-14 bottom-0 text-[9px] font-mono uppercase text-[#FFDE59]/70 tracking-widest pointer-events-none font-bold flex items-center gap-1.5">
          <span className="animate-pulse">16 GB (OOM)</span>
          <span className="w-2 h-px bg-[#FFDE59]/40" />
        </div>

        {/* The Track Rail */}
        <div className="absolute inset-y-0 w-0.5 bg-gradient-to-b from-white/10 via-white/20 to-[#FFDE59]/30 rounded-full" />

        {/* Rail Progress Fill */}
        <div 
          className="absolute top-0 w-0.5 bg-gradient-to-b from-[#FFDE59] to-[#FFDE59]/80 rounded-full shadow-[0_0_10px_rgba(255,222,89,0.8)] transition-all duration-75"
          style={{ height: `${scrollProgress * 100}%` }}
        />

        {/* The Rolling Mascot Container */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 cursor-pointer pointer-events-auto group"
          style={{
            top: `calc(${scrollProgress * 100}% - ${scrollProgress * 56}px)`,
            transition: 'top 0.05s linear'
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handleClick}
          title="Click me!"
        >
          {/* Speech Bubble on Hover or Milestone */}
          <div 
            className={`absolute right-16 top-1/2 -translate-y-1/2 transition-all duration-300 pointer-events-none ${
              isHovered || scrollProgress > 0.02
                ? 'opacity-100 translate-x-0 scale-100' 
                : 'opacity-0 translate-x-2 scale-95'
            }`}
          >
            <div className="relative bg-[#090b10]/95 border border-white/20 text-white rounded-xl px-3.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.9),_0_0_20px_rgba(0,0,0,0.8)] backdrop-blur-xl whitespace-nowrap">
              <div className="flex items-center gap-2 font-mono text-[10px] text-[#FFDE59] tracking-wider uppercase font-bold mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFDE59] animate-ping" />
                <span>RAM Stealer // {ramStolen} GB</span>
              </div>
              <p className="font-sans text-xs text-white/90 font-medium tracking-tight">
                {QUOTES[quoteIndex]}
              </p>
              {/* Triangle speech pointer */}
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-[#090b10] border-t border-r border-white/20 rotate-45" />
            </div>
          </div>

          {/* The Mascot Body (Spins with scroll) */}
          <div 
            className={`relative w-14 h-14 rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.9),_0_0_25px_rgba(255,222,89,0.3)] transition-transform ${
              isBouncing ? 'animate-bounce' : 'group-hover:scale-110'
            }`}
            style={{
              transform: `rotate(${rotation}deg)`
            }}
          >
            <svg 
              viewBox="0 0 64 64" 
              className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="mascotGrad" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#2a3342" />
                  <stop offset="70%" stopColor="#0f172a" />
                  <stop offset="100%" stopColor="#020617" />
                </radialGradient>
                <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFDE59" />
                  <stop offset="50%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#FFDE59" />
                </linearGradient>
              </defs>

              {/* Main Sphere Body */}
              <circle cx="32" cy="32" r="28" fill="url(#mascotGrad)" stroke="url(#goldRim)" strokeWidth="2.5" />

              {/* Spinning Mechanical Spokes / RAM Traces */}
              <circle cx="32" cy="32" r="22" stroke="rgba(255, 222, 89, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="32" y1="4" x2="32" y2="10" stroke="#FFDE59" strokeWidth="2" strokeLinecap="round" />
              <line x1="32" y1="54" x2="32" y2="60" stroke="#FFDE59" strokeWidth="2" strokeLinecap="round" />
              <line x1="4" y1="32" x2="10" y2="32" stroke="#FFDE59" strokeWidth="2" strokeLinecap="round" />
              <line x1="54" y1="32" x2="60" y2="32" stroke="#FFDE59" strokeWidth="2" strokeLinecap="round" />

              {/* 45-degree notch marks for spin visibility */}
              <circle cx="16" cy="16" r="1.5" fill="#FFDE59" opacity="0.6" />
              <circle cx="48" cy="16" r="1.5" fill="#FFDE59" opacity="0.6" />
              <circle cx="16" cy="48" r="1.5" fill="#FFDE59" opacity="0.6" />
              <circle cx="48" cy="48" r="1.5" fill="#FFDE59" opacity="0.6" />

              {/* Arch Linux Emblem on forehead */}
              <path d="M32 14 L36 21 L33.5 21 L32 18 L30.5 21 L28 21 Z" fill="#FFDE59" opacity="0.9" />

              {/* Iconic Dark Sunglasses (matching cover banner) */}
              <g filter="drop-shadow(0 2px 4px rgba(0,0,0,0.95))">
                {/* Sunglasses Bridge */}
                <rect x="29" y="27.5" width="6" height="2.5" rx="1" fill="#050505" />
                {/* Left Lens */}
                <ellipse cx="23" cy="29" rx="8" ry="5.5" fill="#000000" stroke="#1f2937" strokeWidth="1.2" />
                {/* Right Lens */}
                <ellipse cx="41" cy="29" rx="8" ry="5.5" fill="#000000" stroke="#1f2937" strokeWidth="1.2" />
                {/* Sunglasses Specular Glint */}
                <path d="M19 26 Q23 25 25 28" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M37 26 Q41 25 43 28" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" strokeLinecap="round" />
              </g>

              {/* Cheeky Smirk */}
              <path d="M28 41 Q34 45 38 40" stroke="#FFDE59" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        </div>
      </aside>
    </>
  );
};

export default RollingMascot;
