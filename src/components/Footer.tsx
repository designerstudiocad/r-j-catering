import React from 'react';
import { BUSINESS_INFO, HIBACHI_BUSINESS_INFO } from '../data';
import { Instagram, Phone, MapPin, Heart, Sparkles } from 'lucide-react';
import logoImg from '../assets/images/rj_catering_logo_1781634746329.jpg';
import hibachiLogoImg from '../assets/images/hibachi_logo.png';

interface FooterProps {
  setCurrentPage?: (page: 'home' | 'menu' | 'events' | 'booking' | 'about' | 'host') => void;
  brand?: 'mexican' | 'hibachi';
}

export default function Footer({ setCurrentPage, brand = 'mexican' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handlePageClick = (page: 'home' | 'menu' | 'events' | 'booking' | 'about' | 'host') => {
    if (setCurrentPage) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isMexican = brand === 'mexican';
  const logo = isMexican ? logoImg : hibachiLogoImg;
  const brandTitle = isMexican ? 'R&J Catering' : 'R&J Hibachi Grill';
  const brandSubtitle = isMexican ? 'Sabor Oaxaqueño' : 'Sizzling Grill & Show';
  const accentText = isMexican ? 'text-terracotta' : 'text-red-500';
  const hoverText = isMexican ? 'hover:text-terracotta' : 'hover:text-red-500';
  const iconColor = isMexican ? 'text-cactus' : 'text-amber-500';

  return (
    <footer className="bg-cream text-charcoal py-8 border-t border-sand-dark/20 relative overflow-hidden">
      {/* Subtle decorative background detail */}
      <div className="absolute top-0 left-0 w-24 h-24 bg-cactus-light/5 rounded-br-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-terracotta-dark/5 rounded-tl-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-6 border-b border-sand-dark/20">
          
          {/* Brand/Logo block */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => handlePageClick('home')} 
              className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-xl p-1 group"
              aria-label={`${brandTitle} Home`}
            >
              <img 
                src={logo} 
                alt={`${brandTitle} Logo`} 
                className="w-12 h-12 rounded-full border border-sand-dark/20 shadow-sm object-contain p-1 bg-black"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className={`font-brand font-bold text-base tracking-[0.03em] text-white group-hover:${accentText} transition-colors`}>
                  <span className={`font-display font-semibold ${accentText} mr-1`}>
                    {isMexican ? 'R&J' : 'R&J'}
                  </span>
                  {isMexican ? 'Catering' : 'Hibachi Grill'}
                </span>
                <span className={`font-sans text-[10px] uppercase tracking-widest font-semibold leading-none mt-0.5 ${isMexican ? 'text-cactus-light' : 'text-red-400'}`}>
                  {brandSubtitle}
                </span>
              </div>
            </button>
          </div>

          {/* Compact Navigation Links row */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-charcoal-light">
            <button onClick={() => handlePageClick('home')} className={`${hoverText} transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded px-1`}>
              Home
            </button>
            <button onClick={() => handlePageClick('menu')} className={`${hoverText} transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded px-1`}>
              Specialties
            </button>
            <button onClick={() => handlePageClick('events')} className={`${hoverText} transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded px-1`}>
              Catering
            </button>
            <button onClick={() => handlePageClick('booking')} className={`${hoverText} transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded px-1 ${accentText}`}>
              Book & Quote
            </button>
            <button onClick={() => handlePageClick('host')} className="text-amber-400 hover:text-amber-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded px-1 font-mono text-xs">
              🔒 Owner Console
            </button>
          </nav>

          {/* Clean Contact & Location items */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2 text-xs font-medium text-charcoal-light font-sans">
            <div className="flex items-center gap-2">
              <MapPin className={`w-4 h-4 shrink-0 ${accentText}`} aria-hidden="true" />
              <span>{BUSINESS_INFO.location}</span>
            </div>

            <a 
              href={`tel:${BUSINESS_INFO.phoneFormatted}`} 
              className={`flex items-center gap-2 ${hoverText} transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded px-1`}
              aria-label={`Call ${BUSINESS_INFO.phone}`}
            >
              <Phone className={`w-4 h-4 shrink-0 group-hover:scale-110 transition-transform ${iconColor}`} aria-hidden="true" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            <a 
              href={isMexican ? BUSINESS_INFO.instagram : HIBACHI_BUSINESS_INFO.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`flex items-center gap-2 ${hoverText} transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded px-1`}
              aria-label={`Visit our Instagram ${isMexican ? BUSINESS_INFO.instagramHandle : HIBACHI_BUSINESS_INFO.instagramHandle}`}
            >
              <Instagram className={`w-4 h-4 shrink-0 group-hover:scale-110 transition-transform ${accentText}`} aria-hidden="true" />
              <span>{isMexican ? BUSINESS_INFO.instagramHandle : HIBACHI_BUSINESS_INFO.instagramHandle}</span>
            </a>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] text-charcoal-light/60 gap-4">
          <div className="flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
            <span>&copy; {currentYear} <strong>{isMexican ? BUSINESS_INFO.name : HIBACHI_BUSINESS_INFO.name}</strong>.</span>
            <span className="hidden sm:inline text-sand-dark/40">•</span>
            <span className="flex items-center gap-1 text-gold font-semibold">
              <Sparkles className="w-3 h-3" />
              {isMexican ? 'Genuine Oaxacan Recipes' : 'Sizzling Teppanyaki Shows'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Made with love in Santa Maria, CA</span>
            <Heart className="w-3 h-3 text-chili fill-current animate-pulse" />
          </div>
        </div>

      </div>
    </footer>
  );
}
