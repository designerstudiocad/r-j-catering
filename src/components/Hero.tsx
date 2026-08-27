import React from 'react';
import { CalendarDays, ChevronRight, Sparkles, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, HIBACHI_BUSINESS_INFO } from '../data';
import tacoBarBg from '../assets/images/taco_bar_background_1781631220372.jpg';
import userUploadedBg from './f71d96c0-33a7-4614-9334-c1e4f37ef198.png';
import hibachiImg from '../assets/images/IMG_0367.jpeg';
import hibachiHeroBackgroundImg from '../assets/images/hibachi_hero_background.png';

import myUploadedBg from '../assets/images/chatgpt_hero_bg.png';

interface HeroProps {
  onNavigate?: (page: 'home' | 'about' | 'menu' | 'events' | 'booking') => void;
  brand: 'mexican' | 'hibachi';
}

export default function Hero({ onNavigate, brand = 'mexican' }: HeroProps) {
  const handleScrollToSection = (id: string) => {
    if (id === '#booking' && onNavigate) {
      onNavigate('booking');
    } else if (id === '#menu' && onNavigate) {
      onNavigate('menu');
    }
  };

  const HERO_BACKGROUND_IMAGE_URL = brand === 'mexican' ? myUploadedBg : hibachiHeroBackgroundImg;

  return (
    <section id="home" className="relative bg-black h-screen flex items-center justify-center overflow-hidden px-4">
      
      {/* BACKGROUND IMAGE SLOT (Configurable by user) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        {HERO_BACKGROUND_IMAGE_URL ? (
          <>
            <img 
              src={HERO_BACKGROUND_IMAGE_URL} 
              alt={brand === 'mexican' ? "Oaxacan Catering Background" : "Hibachi Grill Background"} 
              className={`w-full h-full object-cover transition-all duration-700 ${
                brand === 'mexican' ? 'scale-105' : 'scale-100 opacity-90'
              }`}
              referrerPolicy="no-referrer"
            />
            {/* Center soft dark overlay */}
            <div className={`absolute inset-0 bg-black/20 pointer-events-none ${brand === 'hibachi' ? 'bg-black/40' : ''}`} />
            
            {/* Radial Vignette: fades TO SOLID BLACK at all the edges */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.95)_100%)] pointer-events-none" />
            
            {/* Linear gradients on edges to completely blend into solid black margins */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent pointer-events-none" />
          </>
        ) : (
          /* High-aesthetic interactive placeholder slot for background */
          <div className="w-full h-full bg-sand/35 border-b border-sand-dark/40 relative flex flex-col items-center justify-center">
            {/* Intricate subtle grid overlay */}
            <div className="absolute inset-0 bg-grid-lace opacity-30" />
            
            <div className="flex flex-col items-center justify-center text-charcoal/20 select-none pb-12 sm:pb-0 pointer-events-none">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-charcoal/15 flex items-center justify-center mb-3">
                <ImageIcon className="w-8 h-8" />
              </div>
              <p className="font-mono text-xs uppercase tracking-widest font-semibold">Hero Background Image Slot</p>
              <p className="text-[10px] italic mt-1">(Replace HERO_BACKGROUND_IMAGE_URL in Hero.tsx with your beautiful catering banner)</p>
            </div>

            {/* Gradient vignetting */}
            <div className="absolute inset-0 bg-gradient-to-t from-cream-light via-cream-light/65 to-transparent pointer-none" />
          </div>
        )}
      </div>

      {/* Floating Sparkles & decorative graphics around the hero content */}
      <div className="absolute top-24 left-1/4 w-12 h-12 bg-terracotta/5 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-24 right-1/4 w-16 h-16 bg-cactus/5 rounded-full blur-xl pointer-events-none" />

      {/* HERO CONTENT - Compact, beautiful, conversational, fewer words */}
      <div className="max-w-4xl mx-auto text-center relative z-10 w-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
        
        {/* Big Title - Beautiful, High Character Typography */}
        <div className="space-y-2 mb-6">
          <h1 className="font-display text-4xl sm:text-6xl text-white tracking-tight leading-tight font-bold text-outline-thin drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            {brand === 'mexican' ? 'Oaxacan Flavor' : 'Sizzling & Fresh'}
          </h1>
          <p className={`font-script text-3xl sm:text-5xl text-outline-thin drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] ${
            brand === 'mexican' ? 'text-[#FF4D4D]' : 'text-[#F59E0B]'
          }`}>
            {brand === 'mexican' ? 'for your celebrations' : 'Hibachi Grilled Experience'}
          </p>
          <p className="font-sans text-xs sm:text-sm font-medium text-[#4ADE80] uppercase tracking-widest mt-1.5 text-outline-thin drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
            {brand === 'mexican' ? '(Sabor Oaxaqueño para cada ocasión)' : '(Parrilla, Sabor y Espectáculo en Vivo Directo a Tu Patio)'}
          </p>
        </div>

        {/* Action Controls - Quote my catering + See specialties */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center max-w-sm sm:max-w-md mx-auto mt-8">
          
          <motion.button
            onClick={() => handleScrollToSection('#booking')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className={`group w-full sm:w-auto flex items-center justify-center gap-2.5 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
              brand === 'mexican' 
                ? 'bg-terracotta shadow-terracotta/20 hover:shadow-terracotta/45' 
                : 'bg-red-600 shadow-red-600/20 hover:shadow-red-600/45'
            }`}
            id="hero-book-btn"
            aria-label={brand === 'mexican' ? 'Quote My Catering - Jump to booking form' : 'Quote My Hibachi Show - Jump to booking form'}
          >
            <CalendarDays className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            <div className="flex flex-col text-left leading-tight">
              <span className="text-sm font-bold">
                {brand === 'mexican' ? 'Quote My Catering' : 'Quote My Hibachi Show'}
              </span>
              <span className="text-xs opacity-90 font-normal leading-none mt-0.5">
                {brand === 'mexican' ? '(Cotizar mi Banquete)' : '(Cotizar mi Show Hibachi)'}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 ml-0.5 flex-shrink-0 opacity-80 group-hover:translate-x-0.5 transition-transform duration-100" aria-hidden="true" />
          </motion.button>

          <motion.button
            onClick={() => handleScrollToSection('#menu')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-cream/95 backdrop-blur-sm hover:bg-white border border-sand-dark/80 text-white font-semibold px-7 py-3.5 rounded-xl shadow-sm cursor-pointer animate-[fadeIn_0.5s_ease-out_0.2s_both] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            id="hero-menu-btn"
            aria-label="Explore Menu - Jump to food specialties section"
          >
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold">Explore Menu</span>
              <span className="text-xs text-charcoal-light font-normal leading-none mt-0.5">(Ver el Menú)</span>
            </div>
          </motion.button>

        </div>

      </div>
    </section>
  );
}
