import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, HIBACHI_BUSINESS_INFO } from '../data';
import logoImg from '../assets/images/rj_catering_logo_1781634746329.jpg';
import hibachiImg from '../assets/images/IMG_0367.jpeg';
import hibachiLogoImg from '../assets/images/hibachi_logo.png';

type AppPage = 'home' | 'menu' | 'events' | 'booking' | 'about' | 'host';

interface NavbarProps {
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
  brand: 'mexican' | 'hibachi';
  setBrand: (brand: 'mexican' | 'hibachi') => void;
}

export default function Navbar({ currentPage, setCurrentPage, brand, setBrand }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Check if past top threshold
      if (currentScrollY <= 30) {
        setIsVisible(true);
        setIsScrolled(false);
      } else {
        setIsScrolled(true);

        // Hide when scrolling down, show when scrolling up
        if (currentScrollY > lastScrollY && currentScrollY > 70) {
          // Scrolling down
          if (!isOpen) {
            setIsVisible(false);
          }
        } else if (currentScrollY < lastScrollY - 4) {
          // Scrolling up
          setIsVisible(true);
        }
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isOpen]);

  const navLinks: { en: string; es: string; page: AppPage }[] = [
    { en: 'Home', es: 'Inicio', page: 'home' },
    { en: 'Specialties', es: 'Especialidades', page: 'menu' },
    { en: 'Catering Services', es: 'Servicios', page: 'events' },
    { en: 'Book & Quote', es: 'Reservar y Cotizar', page: 'booking' },
  ];

  const handleLinkClick = (page: AppPage) => {
    setIsOpen(false);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeColor = brand === 'mexican' ? 'text-terracotta' : 'text-red-500';
  const hoverColor = brand === 'mexican' ? 'hover:text-terracotta' : 'hover:text-red-400';
  const underlineColor = brand === 'mexican' ? 'bg-terracotta' : 'bg-red-500';
  const phoneBg = brand === 'mexican' ? 'bg-cactus hover:bg-cactus-dark' : 'bg-neutral-800 hover:bg-neutral-700 border border-neutral-700';
  const bookBg = brand === 'mexican' ? 'bg-terracotta hover:bg-chili' : 'bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/10';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ease-in-out bg-cream/95 backdrop-blur-md shadow-md border-b border-sand-dark/20 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* Top Utility Specialty Bar (Deep elegant charcoal background for premium contrast) */}
      <div className="bg-[#1C1917] text-stone-300 py-1.5 sm:py-2 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Top row on mobile / Left column on desktop: Interactive Service Status & Mobile Owner Console */}
          <div className="w-full sm:w-auto flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider uppercase font-semibold text-stone-400 min-w-0 truncate">
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${brand === 'mexican' ? 'bg-amber-500' : 'bg-red-500'}`}></span>
              </span>
              <span className="truncate">
                {brand === 'mexican' 
                  ? 'Now Booking: Oaxacan Taco Feasts' 
                  : 'Now Booking: Hibachi Shows'}
              </span>
              <span className="text-stone-600 hidden md:inline flex-shrink-0">|</span>
              <span className="hidden md:inline text-stone-400 truncate flex-shrink-0">📍 Santa Maria & Central Coast CA</span>
            </div>

            {/* Mobile-only compact Owner button */}
            <button
              onClick={() => handleLinkClick('host')}
              className="sm:hidden text-[9.5px] font-mono font-bold text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 cursor-pointer bg-stone-900/90 px-2 py-0.5 rounded-full border border-stone-700/60 flex-shrink-0"
              title="Open Owner Management Console"
            >
              <ShieldCheck className="w-3 h-3 text-amber-400" />
              <span>Owner</span>
            </button>
          </div>

          {/* Bottom row on mobile / Right column on desktop: Switcher and Desktop Owner Console */}
          <div className="w-full sm:w-auto flex items-center justify-center sm:justify-end gap-2 sm:gap-3 flex-shrink-0">
            <button
              onClick={() => handleLinkClick('host')}
              className="hidden sm:flex text-[10px] font-mono font-bold text-amber-400 hover:text-amber-300 transition-colors items-center gap-1 cursor-pointer bg-stone-900/80 px-2.5 py-1 rounded-full border border-stone-700/60 flex-shrink-0"
              title="Open Owner & Host Management Console"
            >
              <ShieldCheck className="w-3 h-3 text-amber-400" />
              <span className="whitespace-nowrap">Owner Console</span>
            </button>

            {/* Custom sliding brand/experience switcher */}
            <div className="relative flex items-center bg-[#2E2A27] p-1 rounded-full border border-neutral-700/60 w-full sm:w-auto max-w-sm sm:max-w-none min-w-0 sm:min-w-[270px]">
              <div 
                className="absolute inset-y-1 rounded-full bg-stone-900 shadow-md transition-all duration-300 ease-out" 
                style={{ 
                  left: brand === 'mexican' ? '4px' : 'calc(50% + 2px)', 
                  width: 'calc(50% - 6px)' 
                }} 
              />
              
              <button
                type="button"
                onClick={() => setBrand('mexican')}
                className={`relative z-10 flex-1 px-2.5 sm:px-3.5 py-1 sm:py-1 rounded-full text-[10px] sm:text-[10.5px] font-mono uppercase tracking-wide font-bold transition-colors duration-200 cursor-pointer text-center whitespace-nowrap overflow-hidden text-ellipsis ${
                  brand === 'mexican' ? 'text-white' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                🇲🇽 Oaxacan Mexican
              </button>
              <button
                type="button"
                onClick={() => setBrand('hibachi')}
                className={`relative z-10 flex-1 px-2.5 sm:px-3.5 py-1 sm:py-1 rounded-full text-[10px] sm:text-[10.5px] font-mono uppercase tracking-wide font-bold transition-colors duration-200 cursor-pointer text-center whitespace-nowrap overflow-hidden text-ellipsis ${
                  brand === 'hibachi' ? 'text-white' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                🔥 Hibachi Grilled
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2 group focus:outline-none text-left cursor-pointer"
            >
              <img 
                src={brand === 'mexican' ? logoImg : hibachiLogoImg} 
                alt="R&J Logo" 
                className={`w-11 h-11 rounded-full border shadow-md object-contain p-1 bg-black transition-transform duration-300 group-hover:scale-105 ${
                  brand === 'mexican' ? 'border-sand-dark/20' : 'border-red-500/30'
                }`}
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                {brand === 'mexican' ? (
                  <>
                    <span className="font-brand font-bold text-lg tracking-[0.03em] text-charcoal group-hover:text-terracotta transition-colors duration-200">
                      <span className="font-display font-bold text-xl text-terracotta group-hover:text-chili transition-colors duration-200 mr-1">R&J</span>Catering
                    </span>
                    <span className="font-script text-[14px] text-cactus leading-none -mt-0.5 opacity-90 lowercase font-medium">
                      sabor oaxaqueño
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-brand font-bold text-lg tracking-[0.03em] text-charcoal group-hover:text-red-500 transition-colors duration-200">
                      <span className="font-display font-bold text-xl text-red-500 group-hover:text-amber-500 transition-colors duration-200 mr-1">R&J</span>Hibachi
                    </span>
                    <span className="font-sans font-black text-[9px] uppercase tracking-widest text-red-500 leading-none mt-0.5">
                      TEPPANYAKI GRILL
                    </span>
                  </>
                )}
              </div>
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.en}
                  onClick={() => handleLinkClick(link.page)}
                  className={`font-sans transition-colors duration-200 relative pb-1 group flex flex-col items-center cursor-pointer focus:outline-none ${
                    isActive ? `${activeColor} font-bold` : `text-charcoal-light ${hoverColor}`
                  }`}
                >
                  <span className="text-sm font-semibold">{link.en}</span>
                  <span className="text-[10px] opacity-75 font-medium">({link.es})</span>
                  <span className={`absolute bottom-0 left-0 h-0.5 ${underlineColor} transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </button>
              );
            })}
          </div>

          {/* Call-to-Action & Social Anchors */}
          <div className="hidden sm:flex items-center gap-4">
            <motion.a
              href={brand === 'mexican' ? BUSINESS_INFO.instagram : HIBACHI_BUSINESS_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.12, rotate: 6 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 450, damping: 12 }}
              className={`w-10 h-10 rounded-full bg-sand text-charcoal flex items-center justify-center border border-sand-dark/30 shadow-sm cursor-pointer ${
                brand === 'mexican' ? 'hover:bg-terracotta hover:text-cream' : 'hover:bg-red-600 hover:text-cream'
              }`}
              title="Instagram Page"
              id="nav-ig-link"
            >
              <Instagram className="w-4 h-4" />
            </motion.a>
            
            <motion.a
              href={`tel:${BUSINESS_INFO.phoneFormatted}`}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className={`flex items-center gap-2 ${brand === 'hibachi' ? 'text-white' : 'text-cream'} font-medium px-4 py-2 rounded-xl text-xs sm:text-xs shadow-md cursor-pointer ${phoneBg}`}
              id="nav-phone-link"
            >
              <Phone className="w-3.5 h-3.5" />
              <div className="flex flex-col text-left">
                <span className="font-serif leading-none text-xs">{BUSINESS_INFO.phone}</span>
                <span className="text-[8px] opacity-70 leading-none mt-0.5">Call / Llamar</span>
              </div>
            </motion.a>

            <motion.button
              onClick={() => handleLinkClick('booking')}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className={`text-cream font-medium px-5 py-2 rounded-xl text-xs sm:text-xs shadow-md flex flex-col items-center cursor-pointer ${bookBg}`}
              id="nav-book-link"
            >
              <span className="font-semibold text-[11px] leading-tight">Book & Quote</span>
              <span className="text-[9px] opacity-80 leading-tight">(Cotizar y Reservar)</span>
            </motion.button>
          </div>

          {/* Mobile hamburger and Switcher */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneFormatted}`}
              className={`sm:hidden w-10 h-10 rounded-xl ${brand === 'hibachi' ? 'text-white' : 'text-cream'} flex items-center justify-center shadow-md ${
                brand === 'mexican' ? 'bg-cactus' : 'bg-red-600'
              }`}
              title="Llamar"
            >
              <Phone className="w-4 h-4" />
            </a>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-xl bg-sand border border-sand-dark/40 flex items-center justify-center text-charcoal active:bg-sand/75 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
              id="nav-hamburger-btn"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-cream border-t border-sand-dark/30 shadow-lg px-4 py-6 flex flex-col gap-4">
          
          {/* Mobile & Tablet Drawer Brand Switcher */}
          <div className="relative flex items-center bg-[#2E2A27] p-1 rounded-full border border-neutral-700/60 max-w-sm mx-auto w-full">
            <div 
              className="absolute inset-y-1 rounded-full bg-stone-900 shadow-md transition-all duration-300 ease-out" 
              style={{ 
                left: brand === 'mexican' ? '4px' : 'calc(50% + 2px)', 
                width: 'calc(50% - 6px)' 
              }} 
            />
            <button
              type="button"
              onClick={() => setBrand('mexican')}
              className={`relative z-10 flex-1 py-2.5 px-3 rounded-full text-xs font-mono uppercase tracking-wide font-bold transition-colors duration-200 cursor-pointer text-center whitespace-nowrap overflow-hidden text-ellipsis ${
                brand === 'mexican' ? 'text-white' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              🇲🇽 Oaxacan Mexican
            </button>
            <button
              type="button"
              onClick={() => setBrand('hibachi')}
              className={`relative z-10 flex-1 py-2.5 px-3 rounded-full text-xs font-mono uppercase tracking-wide font-bold transition-colors duration-200 cursor-pointer text-center whitespace-nowrap overflow-hidden text-ellipsis ${
                brand === 'hibachi' ? 'text-white' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              🔥 Hibachi Grilled
            </button>
          </div>

          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.en}
                  onClick={() => handleLinkClick(link.page)}
                  className={`font-sans py-2 px-4 rounded-xl text-left transition-all duration-200 flex flex-col cursor-pointer focus:outline-none ${
                    isActive ? `bg-sand ${activeColor} font-bold` : `hover:bg-sand text-charcoal ${hoverColor}`
                  }`}
                >
                  <span className="text-base font-bold">{link.en}</span>
                  <span className="text-xs text-charcoal/60 font-medium">({link.es})</span>
                </button>
              );
            })}
          </div>

          <div className="h-[1px] bg-sand-dark/40 my-1" />

          <div className="flex flex-col gap-3 px-4">
            <p className="font-sans text-xs text-charcoal/65 font-medium flex items-center gap-2">
              <span>📍 Santa Maria, CA</span>
              <span className="text-sand-dark">•</span>
              <span>{brand === 'mexican' ? 'Authentic Oaxacan' : 'Teppanyaki Show'}</span>
            </p>
            
            <div className="flex gap-3 justify-between items-center mt-2">
              <motion.a
                href={brand === 'mexican' ? BUSINESS_INFO.instagram : HIBACHI_BUSINESS_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="flex flex-1 items-center justify-center gap-2 bg-sand text-charcoal font-semibold py-3 px-4 rounded-xl text-sm border border-sand-dark/30 cursor-pointer"
              >
                <Instagram className={`w-4 h-4 ${brand === 'mexican' ? 'text-terracotta' : 'text-red-500'}`} />
                <div className="flex flex-col items-center">
                  <span className="text-xs leading-none">Instagram</span>
                </div>
              </motion.a>

              <motion.a
                href={`tel:${BUSINESS_INFO.phoneFormatted}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`flex flex-1 items-center justify-center gap-2 ${brand === 'hibachi' ? 'text-white' : 'text-cream'} font-semibold py-3 px-4 rounded-xl text-sm cursor-pointer ${
                  brand === 'mexican' ? 'bg-cactus' : 'bg-red-600'
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                <div className="flex flex-col items-center">
                  <span className="text-xs leading-none">Call</span>
                  <span className="text-[9px] opacity-85 leading-none">(Llamar)</span>
                </div>
              </motion.a>
            </div>

            <motion.button
              onClick={() => handleLinkClick('booking')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full text-cream font-semibold py-3 rounded-xl text-center shadow-md flex flex-col items-center justify-center cursor-pointer ${
                brand === 'mexican' ? 'bg-terracotta' : 'bg-red-600'
              }`}
            >
              <span className="text-sm font-bold">Quote My Event Free</span>
              <span className="text-[10px] opacity-85">(Cotizar mi Evento Gratis)</span>
            </motion.button>

            <button
              onClick={() => handleLinkClick('host')}
              className="w-full py-2.5 text-center text-xs font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200/80 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer mt-1"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>Owner & Host Dispatch Console</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
