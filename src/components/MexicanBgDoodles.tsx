import React from 'react';

interface Doodle {
  id: string;
  type: 'sombrero' | 'cactus' | 'chili' | 'taco' | 'agave' | 'guitar' | 'maracas' | 'pinata' | 'heart' | 'flower';
  x: string; // horizontal percentage-based positioning
  y: string; // vertical percentage-based positioning
  rotate: string; // rotation angle
  scale: string; // visual scale factor
  color: string; // Tailwind class
}

const DOODLES_LIST: Doodle[] = [
  // Left side column 1
  { id: 'd1', type: 'cactus', x: '5%', y: '8%', rotate: 'rotate-12', scale: 'scale-90', color: 'text-cactus/25' },
  { id: 'd2', type: 'chili', x: '8%', y: '25%', rotate: '-rotate-45', scale: 'scale-100', color: 'text-chili/25' },
  { id: 'd3', type: 'sombrero', x: '4%', y: '45%', rotate: 'rotate-6', scale: 'scale-110', color: 'text-terracotta/25' },
  { id: 'd4', type: 'taco', x: '7%', y: '65%', rotate: 'rotate-45', scale: 'scale-95', color: 'text-gold/25' },
  { id: 'd5', type: 'agave', x: '3%', y: '82%', rotate: '-rotate-12', scale: 'scale-105', color: 'text-cactus/25' },

  // Right side column 1
  { id: 'd6', type: 'guitar', x: '92%', y: '10%', rotate: '-rotate-12', scale: 'scale-115', color: 'text-terracotta/25' },
  { id: 'd7', type: 'maracas', x: '89%', y: '30%', rotate: 'rotate-45', scale: 'scale-90', color: 'text-gold/25' },
  { id: 'd8', type: 'pinata', x: '91%', y: '50%', rotate: '-rotate-6', scale: 'scale-110', color: 'text-chili/25' },
  { id: 'd9', type: 'heart', x: '88%', y: '70%', rotate: 'rotate-12', scale: 'scale-100', color: 'text-chili/25' },
  { id: 'd10', type: 'flower', x: '93%', y: '88%', rotate: '-rotate-45', scale: 'scale-95', color: 'text-gold/25' },

  // Inner scattered elements (safe margins)
  { id: 'd11', type: 'chili', x: '18%', y: '18%', rotate: 'rotate-12', scale: 'scale-85', color: 'text-chili/20' },
  { id: 'd12', type: 'cactus', x: '80%', y: '22%', rotate: '-rotate-12', scale: 'scale-90', color: 'text-cactus/20' },
  { id: 'd13', type: 'flower', x: '15%', y: '55%', rotate: 'rotate-30', scale: 'scale-85', color: 'text-gold/20' },
  { id: 'd14', type: 'taco', x: '83%', y: '60%', rotate: '-rotate-30', scale: 'scale-85', color: 'text-gold/20' },
  { id: 'd15', type: 'sombrero', x: '22%', y: '78%', rotate: 'rotate-12', scale: 'scale-95', color: 'text-terracotta/20' },
  { id: 'd16', type: 'agave', x: '78%', y: '85%', rotate: 'rotate-6', scale: 'scale-90', color: 'text-cactus/20' },
];

interface MexicanBgDoodlesProps {
  brand?: 'mexican' | 'hibachi';
}

export default function MexicanBgDoodles({ brand = 'mexican' }: MexicanBgDoodlesProps) {
  if (brand === 'hibachi') {
    // Elegant floating fire embers for Hibachi grill theme
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-neutral-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(239,68,68,0.08)_0%,transparent_60%)]" />
        {Array.from({ length: 30 }).map((_, i) => {
          const size = Math.floor(Math.random() * 5) + 3; // 3px to 8px
          const left = Math.random() * 100;
          const delay = Math.random() * 8;
          const duration = Math.random() * 10 + 10;
          return (
            <div
              key={`ember-${i}`}
              className="absolute bg-gradient-to-t from-red-500 to-amber-400 rounded-full blur-[1px] animate-pulse"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${left}%`,
                bottom: `-20px`,
                opacity: Math.random() * 0.4 + 0.1,
                animation: `floatUp ${duration}s linear infinite, sway ${Math.random() * 4 + 4}s ease-in-out infinite alternate`,
                animationDelay: `${delay}s, ${delay}s`,
              }}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {DOODLES_LIST.map((doodle) => (
        <div
          key={doodle.id}
          className={`absolute transition-all duration-700 opacity-20 hover:opacity-50 ${doodle.color} ${doodle.rotate} ${doodle.scale}`}
          style={{
            left: doodle.x,
            top: doodle.y,
          }}
        >
          <DoodleIcon type={doodle.type} />
        </div>
      ))}
    </div>
  );
}

function DoodleIcon({ type }: { type: Doodle['type'] }) {
  switch (type) {
    case 'sombrero':
      return (
        <svg width="45" height="30" viewBox="0 0 45 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Sombrero crown */}
          <path d="M15 16C15 10 18 5 22.5 5C27 5 30 10 30 16H15Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 10C20 9 22.5 9 24.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Sombrero brim */}
          <path d="M3 21C11 15 34 15 42 21C39 25 6 25 3 21Z" stroke="currentColor" strokeWidth="2.5" fill="currentColor" strokeLinecap="round" />
          {/* Decorative lines */}
          <path d="M8 20.5H37" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'cactus':
      return (
        <svg width="35" height="45" viewBox="0 0 35 45" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Main trunk */}
          <rect x="14" y="5" width="7" height="35" rx="3.5" stroke="currentColor" strokeWidth="2.5" />
          {/* Left arm */}
          <path d="M14 22H9C7 22 7 15 7 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Right arm */}
          <path d="M21 17H26C28 17 28 11 28 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Ribs lines */}
          <line x1="17.5" y1="9" x2="17.5" y2="35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Ground dirt */}
          <path d="M10 40H25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'chili':
      return (
        <svg width="30" height="35" viewBox="0 0 30 35" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Stem */}
          <path d="M15 4C16 7 13 9 12 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Chili pepper body */}
          <path d="M12 10C16 10 22 13 22 20C22 27 16 31 12 31C9 31 5 28 5 20C5 13 9 10 12 10Z M12 10C10.5 13.5 10 19 12 24" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      );
    case 'taco':
      return (
        <svg width="40" height="25" viewBox="0 0 40 25" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Folded shell */}
          <path d="M4 21C4 11 12 4 20 4C28 4 36 11 36 21H4Z" stroke="currentColor" strokeWidth="2.5" fill="none" />
          {/* Shell decorations */}
          <path d="M10 21C11.5 14.5 28.5 14.5 30 21" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
          {/* Fun cartoon fillings poking out */}
          <path d="M13 10C14 8 16 8 17 11C19 9 21 9 22 12C24 10 26 10 27 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'agave':
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Multi-spiked core agave */}
          <path d="M19 32C19 32 10 26 12 16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M19 32C19 32 28 26 26 16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M19 32C19 5 19 5 19 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M19 32C19 32 6 28 4 20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M19 32C19 32 32 28 34 20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M19 32C19 32 13 22 16 10" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M19 32C19 32 25 22 22 10" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'guitar':
      return (
        <svg width="25" height="42" viewBox="0 0 25 42" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Neck */}
          <rect x="11" y="4" width="3" height="20" rx="1" stroke="currentColor" strokeWidth="2" />
          {/* Headstock */}
          <rect x="9" y="1" width="7" height="4" rx="1.5" stroke="currentColor" strokeWidth="2" />
          {/* Curved guitar body */}
          <path d="M5 24C3 26 4 30 7 32C10 33 15 33 18 32C21 30 22 26 20 24C18 22 7 22 5 24Z" stroke="currentColor" strokeWidth="2" />
          <path d="M6 31C4.5 34 8 39 12.5 39C17 39 20.5 34 19 31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          {/* Sound hole */}
          <circle cx="12.5" cy="27" r="2.5" stroke="currentColor" strokeWidth="2" fill="currentColor" />
        </svg>
      );
    case 'maracas':
      return (
        <svg width="35" height="35" viewBox="0 0 35 35" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Maraca 1 */}
          <g transform="rotate(-20 15 15)">
            <ellipse cx="12" cy="12" rx="6" ry="8" stroke="currentColor" strokeWidth="2.2" />
            <line x1="12" y1="20" x2="12" y2="28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M8 12C10 11 14 11 16 12" stroke="currentColor" strokeWidth="1.5" />
          </g>
          {/* Maraca 2 */}
          <g transform="rotate(35 20 20)">
            <ellipse cx="22" cy="14" rx="5" ry="7" stroke="currentColor" strokeWidth="2" />
            <line x1="22" y1="21" x2="22" y2="28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'pinata':
      return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Star pinata center circle */}
          <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="2.5" />
          {/* Spikes / Cones of the star */}
          <path d="M20 14L20 4L17 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 26L20 36L23 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 20L4 20L14 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M26 20L36 20L26 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 15L7 7L13 13" stroke="currentColor" strokeWidth="1.8" />
          <path d="M25 25L33 33L27 27" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'heart':
      return (
        <svg width="35" height="35" viewBox="0 0 35 35" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Milagro heart outer rays / corona */}
          <path d="M12 4L11 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17.5 2L17.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M23 4L24 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Sacred Heart core */}
          <path d="M12 14C8 10 5 15 8 19C11 23 17.5 28 17.5 28C17.5 28 24 23 27 19C30 15 27 10 23 14C20.5 16.5 17.5 16.5 17.5 16.5C17.5 16.5 14.5 16.5 12 14Z" stroke="currentColor" strokeWidth="2.5" />
          {/* Flame details */}
          <path d="M15 11C16.5 8 18.5 8 20 11C19 12 16 12 15 11z" fill="currentColor" />
        </svg>
      );
    case 'flower':
      return (
        <svg width="35" height="35" viewBox="0 0 35 35" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          {/* Central seed disc */}
          <circle cx="17.5" cy="17.5" r="4" stroke="currentColor" strokeWidth="2.5" />
          {/* Scattered petals */}
          <circle cx="17.5" cy="10" r="3.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.5" cy="25" r="3.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="10" cy="17.5" r="3.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="25" cy="17.5" r="3.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="12.2" cy="12.2" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="22.8" cy="22.8" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12.2" cy="22.8" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="22.8" cy="12.2" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return null;
  }
}
