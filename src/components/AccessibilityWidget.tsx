import React, { useState, useEffect, useRef } from 'react';
import {
  Accessibility,
  X,
  Type,
  Contrast,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Square,
  Underline,
  RotateCcw,
  Check,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type TextSize = 'sm' | 'normal' | 'lg' | 'xl';

const STORAGE_KEYS = {
  FONT_SIZE: 'rj_a11y_font_size',
  HIGH_CONTRAST: 'rj_a11y_high_contrast',
  UNDERLINE_LINKS: 'rj_a11y_underline_links',
};

export default function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [textSize, setTextSize] = useState<TextSize>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [underlineLinks, setUnderlineLinks] = useState(false);
  const [speechState, setSpeechState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Announce messages to assistive tech
  const announce = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3000);
  };

  // Load saved preferences on mount
  useEffect(() => {
    try {
      const savedSize = localStorage.getItem(STORAGE_KEYS.FONT_SIZE) as TextSize | null;
      if (savedSize && ['sm', 'normal', 'lg', 'xl'].includes(savedSize)) {
        applyTextSize(savedSize);
      }

      const savedContrast = localStorage.getItem(STORAGE_KEYS.HIGH_CONTRAST) === 'true';
      if (savedContrast) {
        applyHighContrast(true);
      }

      const savedUnderline = localStorage.getItem(STORAGE_KEYS.UNDERLINE_LINKS) === 'true';
      if (savedUnderline) {
        applyUnderlineLinks(true);
      }
    } catch {
      // localStorage may be unavailable in restricted sandbox
    }

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Sync Text Size class on <html>
  const applyTextSize = (size: TextSize) => {
    setTextSize(size);
    const root = document.documentElement;
    root.classList.remove('font-size-sm', 'font-size-normal', 'font-size-lg', 'font-size-xl');
    if (size !== 'normal') {
      root.classList.add(`font-size-${size}`);
    }
    try {
      localStorage.setItem(STORAGE_KEYS.FONT_SIZE, size);
    } catch {}
  };

  const handleSetTextSize = (size: TextSize) => {
    applyTextSize(size);
    const labels: Record<TextSize, string> = {
      sm: 'Small (90%)',
      normal: 'Default (100%)',
      lg: 'Large (115%)',
      xl: 'Extra Large (130%)',
    };
    announce(`Text size set to ${labels[size]}`);
  };

  // Sync High Contrast class on <html>
  const applyHighContrast = (enable: boolean) => {
    setHighContrast(enable);
    const root = document.documentElement;
    if (enable) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.HIGH_CONTRAST, String(enable));
    } catch {}
  };

  const toggleHighContrast = () => {
    const next = !highContrast;
    applyHighContrast(next);
    announce(next ? 'High contrast mode enabled' : 'High contrast mode disabled');
  };

  // Sync Underline Links class on <html>
  const applyUnderlineLinks = (enable: boolean) => {
    setUnderlineLinks(enable);
    const root = document.documentElement;
    if (enable) {
      root.classList.add('underline-links');
    } else {
      root.classList.remove('underline-links');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.UNDERLINE_LINKS, String(enable));
    } catch {}
  };

  const toggleUnderlineLinks = () => {
    const next = !underlineLinks;
    applyUnderlineLinks(next);
    announce(next ? 'Link underlines enabled' : 'Link underlines disabled');
  };

  // Web Speech API Native Read-Aloud
  const extractPageText = (): string => {
    const mainEl = document.querySelector('main') || document.querySelector('#main-content') || document.body;
    if (!mainEl) return '';

    // Clone node to strip hidden/non-reading elements safely
    const clone = mainEl.cloneNode(true) as HTMLElement;
    const toRemove = clone.querySelectorAll('script, style, noscript, nav, [aria-hidden="true"], .hidden');
    toRemove.forEach((el) => el.remove());

    const text = clone.innerText || clone.textContent || '';
    return text.replace(/\s+/g, ' ').trim();
  };

  const handleStartSpeech = () => {
    if (!('speechSynthesis' in window)) {
      announce('Speech synthesis is not supported in this browser.');
      return;
    }

    if (speechState === 'paused') {
      window.speechSynthesis.resume();
      setSpeechState('playing');
      announce('Resuming read-aloud');
      return;
    }

    window.speechSynthesis.cancel();
    const textToRead = extractPageText();

    if (!textToRead) {
      announce('No readable text found on this page.');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    utterance.onstart = () => {
      setSpeechState('playing');
      announce('Starting read-aloud of page content');
    };

    utterance.onend = () => {
      setSpeechState('idle');
      announce('Read-aloud completed');
    };

    utterance.onerror = () => {
      setSpeechState('idle');
      announce('Read-aloud stopped');
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handlePauseSpeech = () => {
    if ('speechSynthesis' in window && speechState === 'playing') {
      window.speechSynthesis.pause();
      setSpeechState('paused');
      announce('Read-aloud paused');
    }
  };

  const handleStopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeechState('idle');
      announce('Read-aloud stopped');
    }
  };

  // Reset all accessibility settings
  const handleResetAll = () => {
    applyTextSize('normal');
    applyHighContrast(false);
    applyUnderlineLinks(false);
    handleStopSpeech();

    try {
      localStorage.removeItem(STORAGE_KEYS.FONT_SIZE);
      localStorage.removeItem(STORAGE_KEYS.HIGH_CONTRAST);
      localStorage.removeItem(STORAGE_KEYS.UNDERLINE_LINKS);
    } catch {}

    announce('All accessibility options have been reset to defaults.');
  };

  // Keyboard navigation inside panel & Escape handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const hasActiveCustomizations =
    textSize !== 'normal' || highContrast || underlineLinks || speechState !== 'idle';

  return (
    <>
      {/* Live Region for Screen Reader Announcements */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </div>

      {/* Floating Widget Container (Bottom Left to avoid any right-side chat or form elements) */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start select-none font-sans">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={panelRef}
              id="accessibility-panel"
              role="dialog"
              aria-label="Accessibility settings"
              aria-modal="false"
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="mb-3 w-80 sm:w-88 bg-neutral-900/95 text-white backdrop-blur-md rounded-2xl shadow-2xl border-2 border-stone-700/80 p-4.5 overflow-hidden flex flex-col gap-4"
            >
              {/* Panel Header */}
              <div className="flex items-center justify-between border-b border-stone-700/70 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-terracotta/20 border border-terracotta/40 flex items-center justify-center text-terracotta-light">
                    <Accessibility className="w-4.5 h-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold tracking-tight text-white leading-none">
                      Accessibility Options
                    </h2>
                    <span className="text-[10px] text-stone-400 font-medium leading-none block mt-0.5">
                      Herramientas de Accesibilidad
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    triggerBtnRef.current?.focus();
                  }}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta cursor-pointer"
                  aria-label="Close accessibility options"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* 1. TEXT SIZE CONTROLS */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-stone-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Type className="w-3.5 h-3.5 text-terracotta-light" aria-hidden="true" />
                    <span>Text Size</span>
                  </label>
                  <span className="text-[11px] font-mono text-terracotta-light font-bold">
                    {textSize === 'sm' && '90%'}
                    {textSize === 'normal' && '100%'}
                    {textSize === 'lg' && '115%'}
                    {textSize === 'xl' && '130%'}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 bg-stone-950/60 p-1 rounded-xl border border-stone-800">
                  <button
                    type="button"
                    onClick={() => handleSetTextSize('sm')}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                      textSize === 'sm'
                        ? 'bg-terracotta text-white shadow-sm font-bold'
                        : 'text-stone-300 hover:text-white hover:bg-stone-800'
                    }`}
                    aria-label="Small text size (90%)"
                    aria-pressed={textSize === 'sm'}
                  >
                    <span className="text-[11px]">A-</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSetTextSize('normal')}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                      textSize === 'normal'
                        ? 'bg-terracotta text-white shadow-sm font-bold'
                        : 'text-stone-300 hover:text-white hover:bg-stone-800'
                    }`}
                    aria-label="Normal text size (100%)"
                    aria-pressed={textSize === 'normal'}
                  >
                    <span className="text-xs">100%</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSetTextSize('lg')}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                      textSize === 'lg'
                        ? 'bg-terracotta text-white shadow-sm font-bold'
                        : 'text-stone-300 hover:text-white hover:bg-stone-800'
                    }`}
                    aria-label="Large text size (115%)"
                    aria-pressed={textSize === 'lg'}
                  >
                    <span className="text-sm font-bold">A+</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSetTextSize('xl')}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                      textSize === 'xl'
                        ? 'bg-terracotta text-white shadow-sm font-bold'
                        : 'text-stone-300 hover:text-white hover:bg-stone-800'
                    }`}
                    aria-label="Extra large text size (130%)"
                    aria-pressed={textSize === 'xl'}
                  >
                    <span className="text-base font-bold">A++</span>
                  </button>
                </div>
              </div>

              {/* 2. HIGH CONTRAST TOGGLE */}
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={toggleHighContrast}
                  className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                    highContrast
                      ? 'bg-yellow-400 text-black border-yellow-300 font-bold shadow-md'
                      : 'bg-stone-950/60 hover:bg-stone-800 text-stone-200 border-stone-800'
                  }`}
                  aria-pressed={highContrast}
                  aria-label="Toggle High Contrast Mode (7:1 contrast ratio)"
                >
                  <div className="flex items-center gap-2.5">
                    <Contrast className={`w-4 h-4 ${highContrast ? 'text-black' : 'text-yellow-400'}`} aria-hidden="true" />
                    <div>
                      <span className="text-xs font-bold block leading-tight">
                        High Contrast Mode
                      </span>
                      <span className={`text-[10px] block leading-tight ${highContrast ? 'text-black/80' : 'text-stone-400'}`}>
                        WCAG AAA 7:1 stark visibility
                      </span>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${highContrast ? 'bg-black text-yellow-400 border-black' : 'border-stone-600 bg-stone-900'}`}>
                    {highContrast && <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />}
                  </div>
                </button>
              </div>

              {/* 3. NATIVE READ-ALOUD (Web Speech API) */}
              <div className="space-y-2 bg-stone-950/60 p-2.5 rounded-xl border border-stone-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-cactus-light" aria-hidden="true" />
                    <span>Read Aloud</span>
                  </span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-stone-800 text-stone-300 font-bold">
                    {speechState === 'playing' ? 'Playing' : speechState === 'paused' ? 'Paused' : 'Native TTS'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {speechState === 'idle' ? (
                    <button
                      type="button"
                      onClick={handleStartSpeech}
                      className="flex-1 py-2 px-3 rounded-lg bg-cactus hover:bg-cactus-dark text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cactus-light"
                      aria-label="Read main page content aloud using browser speech synthesis"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Read Page Content</span>
                    </button>
                  ) : (
                    <>
                      {speechState === 'playing' ? (
                        <button
                          type="button"
                          onClick={handlePauseSpeech}
                          className="flex-1 py-2 px-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                          aria-label="Pause read-aloud"
                        >
                          <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span>Pause</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleStartSpeech}
                          className="flex-1 py-2 px-2.5 rounded-lg bg-cactus hover:bg-cactus-dark text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cactus-light"
                          aria-label="Resume read-aloud"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span>Resume</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleStopSpeech}
                        className="py-2 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                        aria-label="Stop read-aloud"
                      >
                        <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Stop</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* 4. UNDERLINE LINKS TOGGLE */}
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={toggleUnderlineLinks}
                  className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                    underlineLinks
                      ? 'bg-cactus/20 border-cactus-light text-white font-bold'
                      : 'bg-stone-950/60 hover:bg-stone-800 text-stone-200 border-stone-800'
                  }`}
                  aria-pressed={underlineLinks}
                  aria-label="Force underline on all website links"
                >
                  <div className="flex items-center gap-2.5">
                    <Underline className="w-4 h-4 text-cactus-light" aria-hidden="true" />
                    <div>
                      <span className="text-xs font-bold block leading-tight">
                        Underline All Links
                      </span>
                      <span className="text-[10px] text-stone-400 block leading-tight">
                        Subrayar todos los enlaces
                      </span>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${underlineLinks ? 'bg-cactus text-white border-cactus-light' : 'border-stone-600 bg-stone-900'}`}>
                    {underlineLinks && <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />}
                  </div>
                </button>
              </div>

              {/* 5. RESET BUTTON */}
              <div className="pt-1 border-t border-stone-700/60">
                <button
                  type="button"
                  onClick={handleResetAll}
                  disabled={!hasActiveCustomizations}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                    hasActiveCustomizations
                      ? 'bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-600'
                      : 'bg-stone-950/40 text-stone-500 border border-stone-900 cursor-not-allowed'
                  }`}
                  aria-label="Reset all accessibility settings to default"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset All Settings (Restablecer)</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Trigger Button - Explicitly circular & strictly centered */}
        <div className="relative group">
          <motion.button
            ref={triggerBtnRef}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className={`w-14 h-14 min-w-[56px] min-h-[56px] max-w-[56px] max-h-[56px] p-0 rounded-full shadow-2xl flex items-center justify-center border-2 transition-all cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
              isOpen
                ? 'bg-terracotta text-white border-white ring-2 ring-terracotta/60'
                : hasActiveCustomizations
                ? 'bg-neutral-900 text-yellow-400 border-yellow-400 shadow-yellow-500/20'
                : 'bg-neutral-900 hover:bg-neutral-800 text-white border-terracotta/70 hover:border-terracotta shadow-black/60'
            }`}
            aria-label="Accessibility options"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-controls="accessibility-panel"
          >
            {/* Perfectly centered Accessibility Icon */}
            <Accessibility className="w-7 h-7 stroke-[2.2] shrink-0 pointer-events-none" aria-hidden="true" />

            {/* Active indicator dot */}
            {hasActiveCustomizations && !isOpen && (
              <span
                className="absolute top-0 right-0 w-3.5 h-3.5 bg-yellow-400 border-2 border-neutral-900 rounded-full"
                title="Active accessibility customizations"
                aria-hidden="true"
              />
            )}
          </motion.button>

          {/* Accessible Tooltip on hover/focus - Isolated outside button flexbox */}
          <div className="hidden sm:block opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1 bg-neutral-900 text-white text-[11px] font-bold rounded-lg whitespace-nowrap pointer-events-none shadow-lg border border-stone-700 z-50">
            Accessibility Options
          </div>
        </div>
      </div>
    </>
  );
}
