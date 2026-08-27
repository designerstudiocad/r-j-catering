import React from 'react';

export function PapelPicadoBorder({ brand = 'mexican' }: { brand?: 'mexican' | 'hibachi' }) {
  if (brand === 'hibachi') {
    return (
      <div className="w-full h-8 relative overflow-hidden flex items-center justify-center bg-transparent pointer-events-none z-20 mt-[-2px]">
        {/* Sleek red pulsing fireline and neon border */}
        <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-red-500 via-amber-400 to-transparent animate-pulse opacity-90 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="bg-neutral-900 px-4 text-[10px] font-mono tracking-widest text-red-500 uppercase flex items-center gap-1.5 border border-red-500/30 rounded-full py-0.5">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            Sizzling Live Grill
          </span>
        </div>
      </div>
    );
  }

  const colors = [
    'fill-terracotta',
    'fill-cactus',
    'fill-chili',
    'fill-terracotta-light',
    'fill-cactus-light',
  ];

  return (
    <div className="w-full overflow-hidden select-none flex items-center justify-center bg-transparent pointer-events-none mt-[-2px] h-8 relative z-20">
      <div className="flex flex-nowrap w-[200%] md:w-[150%] lg:w-[120%] justify-around shrink-0 animate-[shimmer_15s_linear_infinite] opacity-90">
        {Array.from({ length: 24 }).map((_, i) => {
          const colorClass = colors[i % colors.length];
          return (
            <svg
              key={i}
              className={`w-12 h-8 ${colorClass}`}
              viewBox="0 0 100 66"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Decorative flags with standard geometric laser cuts */}
              <path d="M0 0 H100 V50 C100 58.8 88.8 66 75 66 C61.2 66 50 58.8 50 50 C50 58.8 38.8 66 25 66 C11.2 66 0 58.8 0 50 Z" />
              {/* Laser cuts (holes) */}
              <circle cx="50" cy="24" r="5" fill="var(--color-cream)" />
              <circle cx="25" cy="40" r="3" fill="var(--color-cream)" />
              <circle cx="75" cy="40" r="3" fill="var(--color-cream)" />
              <rect x="44" y="38" width="12" height="12" rx="2" fill="var(--color-cream)" />
              <polygon points="15,15 25,25 15,25" fill="var(--color-cream)" />
              <polygon points="85,15 75,25 85,25" fill="var(--color-cream)" />
            </svg>
          );
        })}
      </div>
    </div>
  );
}

export function TextileDivider() {
  return (
    <div className="w-full flex items-center justify-center py-6 select-none pointer-events-none">
      <div className="flex items-center w-full max-w-lg px-4 gap-3">
        <div className="flex-grow h-[1px] bg-gradient-to-r from-transparent via-sand-dark to-sand-dark" />
        
        {/* Zapotec style geometric ornament block */}
        <div className="flex items-center justify-center gap-1.5 text-terracotta">
          <svg className="w-4 h-4 fill-current rotate-45" viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" />
            <rect x="10" y="10" width="4" height="4" fill="currentColor" />
          </svg>
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <polygon points="12,2 22,12 12,22 2,12" stroke="currentColor" strokeWidth="2" fill="none" />
            <polygon points="12,7 17,12 12,17 7,12" fill="currentColor" />
          </svg>
          <svg className="w-4 h-4 fill-current rotate-45" viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" />
            <rect x="10" y="10" width="4" height="4" fill="currentColor" />
          </svg>
        </div>

        <div className="flex-grow h-[1px] bg-gradient-to-l from-transparent via-sand-dark to-sand-dark" />
      </div>
    </div>
  );
}

export function ImagePlaceholder({ 
  aspectRatio = "aspect-video", 
  label = "Photography Spotlight", 
  details = "Real photography will showcase actual catered dishes here." 
}) {
  return (
    <div className={`relative ${aspectRatio} w-full rounded-2xl overflow-hidden bg-sand border-2 border-dashed border-sand-dark/80 group shrink-0 select-none flex flex-col items-center justify-center p-6 text-center shadow-inner transition-colors duration-300 hover:bg-sand/65`}>
      {/* Dynamic background subtle grid */}
      <div className="absolute inset-0 bg-grid-lace opacity-40 pointer-events-none" />
      
      {/* Decorative corners */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-terracotta/40" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-terracotta/40" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-terracotta/40" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-terracotta/40" />

      {/* Center content */}
      <div className="relative z-10 max-w-xs flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-cream-light border border-sand-dark/65 flex items-center justify-center text-terracotta shadow-sm mb-3 group-hover:scale-105 transition-transform duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-camera">
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
            <circle cx="12" cy="13" r="3"/>
          </svg>
        </div>
        <p className="font-mono text-xs text-charcoal/85 tracking-widest uppercase mb-1 font-semibold">
          {label}
        </p>
        <p className="text-xs text-charcoal/65 leading-relaxed font-sans mt-0.5">
          {details}
        </p>
      </div>

      {/* Decorative dimensions indicator */}
      <div className="absolute bottom-3 right-3">
        <span className="font-mono text-[10px] text-charcoal/45 bg-cream/70 px-1.5 py-0.5 rounded border border-sand-dark/40">
          {aspectRatio.replace('aspect-', '').replace('-', ':')} Photo Spot
        </span>
      </div>
    </div>
  );
}
