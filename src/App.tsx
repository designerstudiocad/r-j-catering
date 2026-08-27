/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedFood from './components/FeaturedFood';
import Events from './components/Events';
import InstagramGallery from './components/Instagram';
import Testimonials from './components/Testimonials';
import BookAndQuote from './components/BookAndQuote';
import OwnerConsole from './components/OwnerConsole';
import Footer from './components/Footer';
import { PapelPicadoBorder } from './components/DecorativeBorder';
import MexicanBgDoodles from './components/MexicanBgDoodles';
import AccessibilityWidget from './components/AccessibilityWidget';
import { motion, AnimatePresence } from 'motion/react';

type AppPage = 'home' | 'menu' | 'events' | 'booking' | 'about' | 'host';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [brand, setBrand] = useState<'mexican' | 'hibachi'>('mexican');

  // Handle addressable URL hashes for smooth browser navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();

      if (['menu', 'events', 'booking', 'about'].includes(hash)) {
        setCurrentPage(hash as AppPage);
      } else if (['host', 'console', 'admin', 'portal', 'calendar'].includes(hash)) {
        setCurrentPage('host');
      } else {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const navigateToPage = (page: AppPage) => {
    setCurrentPage(page);
    window.location.hash = '#' + page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If on Host/Owner Console, render full-screen dispatch dashboard
  if (currentPage === 'host') {
    return (
      <OwnerConsole onBackToSite={() => navigateToPage('home')} />
    );
  }

  // Switch between website pages
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="space-y-0" id="home-view">
            {/* Spotlight Showcase & Intro CTAs */}
            <Hero onNavigate={navigateToPage} brand={brand} />

            {/* Decorative Papel Picado Animated divider */}
            <PapelPicadoBorder />

            {/* Live Interactive Client Reviews - Perfect for Social Proof on Home */}
            <div className="py-8 bg-cream/20">
              <Testimonials brand={brand} />
            </div>

            {/* In-Context Instagram Showcase Teaser */}
            <InstagramGallery brand={brand} />
          </div>
        );
      case 'menu':
        return (
          <div className="pt-32" id="menu-view">
            <FeaturedFood brand={brand} />
          </div>
        );
      case 'events':
        return (
          <div className="pt-32" id="events-view">
            <Events onSelectEvent={(eventTitle) => navigateToPage('booking')} brand={brand} />
          </div>
        );
      case 'booking':
        return (
          <div className="pt-32 animate-[fadeIn_0.5s_ease-out]" id="booking-view">
            <BookAndQuote brand={brand} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-cream-light font-sans antialiased text-charcoal relative">
      {/* Cartoon Mexican & Oaxacan culture icons spread throughout the background */}
      <MexicanBgDoodles brand={brand} />

      {/* Dynamic Navigation Pane */}
      <Navbar currentPage={currentPage} setCurrentPage={navigateToPage} brand={brand} setBrand={setBrand} />

      {/* Page Routing Stage with Smooth Exit/Entrance Motion Fades */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full"
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Brand Footer with Navigation callbacks */}
      <Footer setCurrentPage={navigateToPage} brand={brand} />

      {/* Floating Accessibility Widget */}
      <AccessibilityWidget />
    </div>
  );
}
