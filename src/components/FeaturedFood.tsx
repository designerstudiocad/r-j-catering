import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { ImagePlaceholder, TextileDivider } from './DecorativeBorder';
import { Sparkles, Soup, Flame, FlameKindling, X, ChevronLeft, ChevronRight, ZoomIn, CheckCircle2, ArrowRight, Utensils } from 'lucide-react';
import { MenuItem } from '../types';

interface FeaturedFoodProps {
  brand: 'mexican' | 'hibachi';
}

export default function FeaturedFood({ brand = 'mexican' }: FeaturedFoodProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'mains' | 'accompaniments' | 'beverages'>('all');
  const [menuImageErrors, setMenuImageErrors] = useState<Record<string, boolean>>({});
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const categories = brand === 'mexican' ? [
    { id: 'all', en: 'Full Menu', es: 'Todo el Menú' },
    { id: 'mains', en: 'Tacos & Entrées', es: 'Tacos y Platos Fuertes' },
    { id: 'accompaniments', en: 'Handmade Sides', es: 'Acompañamientos' },
    { id: 'beverages', en: 'Aguas Frescas & Drinks', es: 'Aguas Frescas y Bebidas' }
  ] : [
    { id: 'all', en: 'Full Show Menu', es: 'Menú Completo' },
    { id: 'mains', en: 'Teppanyaki Entrées', es: 'Platos Teppanyaki' },
    { id: 'accompaniments', en: 'Hibachi Sides', es: 'Acompañamientos' }
  ];

  const filteredItems = MENU_ITEMS.filter(item => {
    const itemBrand = item.brand || 'mexican';
    const matchesBrand = itemBrand === brand;
    if (!matchesBrand) return false;
    
    if (brand === 'hibachi' && item.category === 'beverages') return false;
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const handleOpenDish = (item: MenuItem, e: React.MouseEvent | React.KeyboardEvent) => {
    triggerRef.current = e.currentTarget as HTMLElement;
    setSelectedItem(item);
  };

  const handleCloseDish = () => {
    setSelectedItem(null);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  };

  // Focus trap & keyboard navigation for the focused modal
  useEffect(() => {
    if (!selectedItem) return;

    // Focus first focusable element or modal container
    const timeout = setTimeout(() => {
      if (modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length > 0) {
          focusable[0].focus();
        }
      }
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseDish();
      } else if (e.key === 'Tab') {
        if (!modalRef.current) return;
        const elements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const focusable = (Array.from(elements) as HTMLElement[]).filter(
          (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
        );

        if (focusable.length === 0) return;

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          if (document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      } else if (e.key === 'ArrowRight') {
        const currentIndex = filteredItems.findIndex(i => i.id === selectedItem.id);
        if (currentIndex !== -1 && currentIndex < filteredItems.length - 1) {
          setSelectedItem(filteredItems[currentIndex + 1]);
        } else if (currentIndex === filteredItems.length - 1) {
          setSelectedItem(filteredItems[0]);
        }
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = filteredItems.findIndex(i => i.id === selectedItem.id);
        if (currentIndex > 0) {
          setSelectedItem(filteredItems[currentIndex - 1]);
        } else if (currentIndex === 0) {
          setSelectedItem(filteredItems[filteredItems.length - 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, filteredItems]);

  const currentItemIndex = selectedItem ? filteredItems.findIndex(i => i.id === selectedItem.id) : -1;

  const handleNextItem = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedItem) return;
    const nextIdx = (currentItemIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
  };

  const handlePrevItem = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedItem) return;
    const prevIdx = (currentItemIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prevIdx]);
  };

  const accentColor = brand === 'mexican' ? 'text-terracotta' : 'text-red-400';
  const tagColor = brand === 'mexican' ? 'text-terracotta-light' : 'text-amber-400';
  const buttonBg = brand === 'mexican' ? 'bg-terracotta' : 'bg-red-600';
  const buttonRing = brand === 'mexican' ? 'focus-visible:ring-terracotta' : 'focus-visible:ring-red-500';
  const lineBg = brand === 'mexican' ? 'bg-terracotta' : 'bg-red-600';
  const hoverText = brand === 'mexican' ? 'group-hover:text-terracotta-light' : 'group-hover:text-amber-400';

  return (
    <section id="menu" aria-labelledby="menu-heading" className="relative bg-cream-light overflow-hidden pt-10 sm:pt-14 pb-20">
      {/* Background visual details */}
      {brand === 'mexican' ? (
        <>
          <div className="absolute top-[600px] right-[-100px] w-96 h-96 rounded-full bg-terracotta/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-20 left-[-100px] w-96 h-96 rounded-full bg-cactus/5 blur-3xl pointer-events-none" />
        </>
      ) : (
        <>
          <div className="absolute top-[600px] right-[-100px] w-96 h-96 rounded-full bg-red-600/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-20 left-[-100px] w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
        </>
      )}

      {/* Structured, clean and compact section heading */}
      <div className="max-w-4xl mx-auto text-center px-4 mb-6 sm:mb-8 relative z-10">
        <span className={`font-mono text-xs uppercase tracking-widest font-extrabold ${tagColor}`}>
          {brand === 'mexican' ? 'Our Flavor • Nuestro Sazón' : 'Sizzling Show • Espectáculo Sizzling'}
        </span>
        <h2 id="menu-heading" className="font-display font-black text-4xl sm:text-5xl text-charcoal mt-1.5 mb-1 leading-tight">
          {brand === 'mexican' ? 'Specialties that Captivate' : 'Teppanyaki Masterpieces'}
        </h2>
        <p className={`font-script text-3xl sm:text-4xl mb-2 ${accentColor}`}>
          {brand === 'mexican' ? 'Especialidades que Cautivan' : 'Obras Maestras Teppanyaki'}
        </p>
        <p className="font-sans text-sm sm:text-base text-charcoal-light max-w-lg mx-auto">
          {brand === 'mexican' 
            ? 'Traditional slow-cooked delicacies, custom-crafted fire-grilled meats, and handcrafted details for a sensory celebration.'
            : 'Premium certified USDA meats, fresh jumbo seafood, and signature egg fried rice cooked live in a theatrical, flame-filled show.'}
        </p>
        <div className="mt-4 flex justify-center">
          <div className={`w-12 h-1 rounded ${lineBg}`} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Dynamic Category Filtering Buttons - Compact and Refined */}
        <div role="tablist" aria-label="Menu categories" className="flex flex-wrap justify-center gap-1.5 sm:gap-2.5 mb-8 sm:mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls="menu-grid"
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 ${buttonRing} focus-visible:ring-offset-2 focus-visible:ring-offset-cream-light flex flex-col items-center justify-center cursor-pointer ${
                activeCategory === cat.id
                  ? `${buttonBg} text-white shadow-md scale-[1.02] font-bold`
                  : 'bg-sand hover:bg-sand-dark text-charcoal-light font-medium'
              }`}
              id={`filter-btn-${cat.id}`}
            >
              <span className="text-xs sm:text-sm font-bold leading-tight">{cat.en}</span>
              <span className="text-[10px] sm:text-xs opacity-80 leading-tight font-normal">({cat.es})</span>
            </button>
          ))}
        </div>

        {/* Food Specialties Cards Grid - 2 in a row on mobile and tablet */}
        <div id="menu-grid" role="region" aria-label="Food specialties catalog" className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => handleOpenDish(item, e)}
              aria-haspopup="dialog"
              aria-label={`View details for ${item.name}`}
              className="group bg-cream rounded-2xl sm:rounded-3xl border border-sand-dark/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-cream-light relative"
            >
              {/* Media image top area */}
              <div className="h-32 sm:h-48 md:h-52 w-full overflow-hidden relative border-b border-sand-dark/40 bg-sand">
                {item.customImage && !menuImageErrors[item.id] ? (
                  <img 
                    src={item.customImage} 
                    alt={`Freshly prepared dish: ${item.name}`} 
                    loading="lazy"
                    onError={() => setMenuImageErrors(prev => ({ ...prev, [item.id]: true }))}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                ) : item.image ? (
                  <img 
                    src={item.image} 
                    alt={`Freshly prepared dish: ${item.name}`} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <ImagePlaceholder 
                    aspectRatio="aspect-video" 
                    label={item.name} 
                    details={brand === 'mexican'
                      ? `A highly photogenic shot showcasing ${item.name.toLowerCase()} plated beautifully with Oaxacan decorations.`
                      : `A beautiful sizzling shot of ${item.name.toLowerCase()} prepared live on the high-heat flat-top griddle.`}
                  />
                )}
                
                {/* Visual badge top right */}
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 flex flex-col gap-1 items-end z-10">
                  {item.tags?.map(tag => (
                    <span 
                      key={tag} 
                      className="font-mono text-[8px] sm:text-[10px] uppercase font-bold bg-cream-light/95 text-white px-2 py-0.5 sm:px-2.5 sm:py-1 rounded shadow-md tracking-wider border border-sand-dark/60 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover overlay hint to expand */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                  <span className="bg-cream text-charcoal font-mono text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-sand-dark">
                    <ZoomIn className="w-3.5 h-3.5 text-terracotta" />
                    <span>Focus Dish</span>
                  </span>
                </div>
              </div>

              {/* Text content details bottom area */}
              <div className="p-3 sm:p-5 md:p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5 sm:mb-2">
                    <span className={`font-mono text-[9px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-wider leading-none ${accentColor}`}>
                      {item.category === 'mains' && (
                        <span>
                          {brand === 'mexican' ? '🔥 From the Embers' : '🔥 Sizzling Teppanyaki'} <span className="text-[8px] sm:text-[10px] opacity-85 font-normal italic hidden sm:inline">({brand === 'mexican' ? 'A las Brazas' : 'Espectáculo en Vivo'})</span>
                        </span>
                      )}
                      {item.category === 'accompaniments' && (
                        <span>
                          {brand === 'mexican' ? '🌾 Handmade' : '🥢 Hibachi Sides'} <span className="text-[8px] sm:text-[10px] opacity-85 font-normal italic hidden sm:inline">({brand === 'mexican' ? 'Hecho a mano' : 'Guarnición'})</span>
                        </span>
                      )}
                      {item.category === 'beverages' && (
                        <span>
                          {brand === 'mexican' ? '🥤 Agua Fresca' : '🍵 Premium Sips'} <span className="text-[8px] sm:text-[10px] opacity-85 font-normal italic hidden sm:inline">({brand === 'mexican' ? 'Agua Fresca' : 'Bebida Fresca'})</span>
                        </span>
                      )}
                    </span>
                  </div>

                  <h3 className={`font-display font-bold text-base sm:text-lg md:text-xl text-charcoal transition-colors duration-200 ${hoverText} leading-snug`}>
                    {item.name}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-charcoal-light leading-snug sm:leading-relaxed mt-1.5 sm:mt-2.5 line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>

                {/* Ingredients/Highlights listed neatly */}
                {item.ingredients && (
                  <div className="mt-3 sm:mt-6 pt-2 sm:pt-4 border-t border-sand-dark/40">
                    <p className="font-mono text-[8px] sm:text-[10px] uppercase tracking-wider text-charcoal-light font-bold leading-tight">
                      {brand === 'mexican' ? 'Flavor & Layout:' : 'Chef Selections:'}
                    </p>
                    <p className="font-sans text-[8px] sm:text-[9px] italic text-charcoal-light/75 leading-none mb-1.5 sm:mb-2 hidden sm:block">
                      {brand === 'mexican' ? '(Sabor y Composición)' : '(Selección del Chef)'}
                    </p>
                    <div className="flex flex-wrap gap-1 sm:gap-1.5">
                      {item.ingredients.map((ing) => (
                        <span
                          key={ing}
                          className={`font-sans text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg border ${
                            brand === 'mexican'
                              ? 'text-cactus-light bg-cactus/20 border-cactus/40'
                              : 'text-amber-300 bg-amber-950/40 border-amber-500/40'
                          }`}
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </button>
          ))}
        </div>
        <div className={`mt-12 border rounded-3xl p-6 sm:p-8 text-left max-w-4xl mx-auto ${
          brand === 'mexican' ? 'bg-cactus/10 border-cactus/30' : 'bg-red-950/30 border-red-600/30'
        }`}>
          <h3 className={`font-display font-bold text-lg flex items-center gap-2 mb-3 ${
            brand === 'mexican' ? 'text-cactus-light' : 'text-red-400'
          }`}>
            {brand === 'mexican' ? 'Premium Service Inclusions • Todo Incluido' : 'Teppanyaki Show Inclusions • Todo Incluido'}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-charcoal-light mb-6 leading-relaxed">
            {brand === 'mexican'
              ? 'We want your event to be completely stress-free. Every catering service package by R&J Catering is loaded with professional event essentials:'
              : 'We bring the premium teppanyaki steakhouse directly to you. Every backyard Hibachi show package is loaded with professional event essentials:'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-cream rounded-2xl border border-sand-dark/50 shadow-sm">
              <span className={`font-mono text-[10px] uppercase font-bold block mb-1 ${
                brand === 'mexican' ? 'text-terracotta' : 'text-red-400'
              }`}>
                {brand === 'mexican' ? '🍽️ Tableware & Setup' : '🍱 Premium Tableware'}
              </span>
              <h4 className="font-sans text-xs sm:text-sm font-semibold text-charcoal">
                {brand === 'mexican' ? 'Plates, Napkins, Utensils & Containers' : 'Plates, Chopsticks, Utensils & Dipping cups'}
              </h4>
              <p className="font-sans text-xs text-charcoal-light mt-1">
                {brand === 'mexican'
                  ? 'We supply heavy-duty plates, elegant paper napkins, plastic eating utensils, and sturdy to-go containers to easily pack any leftover Oaxacan feast.'
                  : 'We supply premium plates, chopsticks, forks, napkins, and customized dipping sauce cups to properly enjoy our signature Hibachi sauces.'}
              </p>
            </div>
            <div className="p-4 bg-cream rounded-2xl border border-sand-dark/50 shadow-sm">
              <span className={`font-mono text-[10px] uppercase font-bold block mb-1 ${
                brand === 'mexican' ? 'text-cactus-light' : 'text-amber-400'
              }`}>
                {brand === 'mexican' ? '🥤 Sips & Refreshments' : '🍹 Dual Sauces & Ice Matcha'}
              </span>
              <h4 className="font-sans text-xs sm:text-sm font-semibold text-charcoal">
                {brand === 'mexican' ? 'Cups, Lids, Straws & Ice Included' : 'Always Fresh Sauces, Green Tea Cups & Ice'}
              </h4>
              <p className="font-sans text-xs text-charcoal-light mt-1">
                {brand === 'mexican'
                  ? 'All of our handcrafted, natural Aguas Frescas are accompanied by heavy-duty plastic cups, leak-proof lids, high-quality straws, and clean ice buckets.'
                  : 'All of our theatrical show setups come with endless in-house Yum Yum & Ginger dipping sauces, heavy-duty cups, straws, lids, and ice for green teas.'}
              </p>
            </div>
          </div>
          <p className="font-sans text-xs text-charcoal-light/80 italic mt-4 text-center">
            {brand === 'mexican'
              ? '* Se incluyen platos, servilletas, utensilios, contenedores para llevar y servicio completo de vasos, tapas, popotes e hielo para las aguas frescas.'
              : '* Se incluyen platos, palillos, tenedores, servilletas, recipientes para salsas, vasos, tapas, popotes e hielo para el té verde o bebidas.'}
          </p>
        </div>

        {/* Bottom Booking reminder */}
        <div className="mt-16 text-center max-w-xl mx-auto bg-sand/60 border border-sand-dark/70 rounded-2xl p-6">
          <p className="font-sans text-xs sm:text-sm text-charcoal">
            {brand === 'mexican' ? (
              <>
                💡 <strong>Want to customize your menu?</strong> We offer custom-budget packages that combine our taco bars, traditional entrees, and live charcoal assemblies.
              </>
            ) : (
              <>
                💡 <strong>Want to customize your show?</strong> We offer custom-budget combinations (Duet, Trio, or Imperial filet mignon & lobster tail packages).
              </>
            )}
          </p>
          <p className="font-sans text-xs text-charcoal-light italic mt-1 leading-snug border-b border-sand-dark/40 pb-3">
            {brand === 'mexican'
              ? '(¿Deseas personalizar tu menú? Ofrecemos paquetes a la medida de tu presupuesto que pueden combinar barras de tacos con platos fuertes tradicionales y carnes a las brazas.)'
              : '(¿Deseas personalizar tu show? Ofrecemos combinaciones de varias carnes adaptadas a tu presupuesto: Dúo, Trío o paquetes de filete miñón con cola de langosta.)'}
          </p>
          <a
            href="#booking"
            className={`inline-flex items-center justify-center gap-1.5 font-sans text-xs sm:text-sm font-bold mt-4 transition-colors underline flex-wrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded ${
              brand === 'mexican' ? 'text-terracotta-light hover:text-white' : 'text-red-400 hover:text-white'
            }`}
          >
            <span>{brand === 'mexican' ? 'Inquire about custom options' : 'Inquire about Hibachi packages'}</span>
            <span className="text-xs font-normal opacity-85">({brand === 'mexican' ? 'Consultar sobre opciones personalizadas' : 'Consultar sobre paquetes de Hibachi'})</span>
            <span>→</span>
          </a>
        </div>

      </div>

      {/* Expanded Focused Dish Modal / Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-dish-title"
          >
            {/* Dark backdrop with blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleCloseDish}
              className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
              aria-hidden="true"
            />

            {/* Modal Container */}
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-cream rounded-3xl border border-sand-dark/60 shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[88vh] focus:outline-none"
            >
              {/* Top Navigation & Close Bar */}
              <div className="absolute top-3 right-3 z-30 flex items-center gap-2">
                <button
                  onClick={handleCloseDish}
                  className="w-10 h-10 rounded-full bg-cream-light/90 hover:bg-cream-light text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta border border-sand-dark"
                  title="Close modal (Escape)"
                  aria-label="Close dish details modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto">
                {/* Large Media Header */}
                <div className="relative h-64 sm:h-80 w-full bg-sand overflow-hidden border-b border-sand-dark/40 select-none">
                  {selectedItem.customImage && !menuImageErrors[selectedItem.id] ? (
                    <img
                      src={selectedItem.customImage}
                      alt={`Full view of ${selectedItem.name}`}
                      onError={() => setMenuImageErrors(prev => ({ ...prev, [selectedItem.id]: true }))}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : selectedItem.image ? (
                    <img
                      src={selectedItem.image}
                      alt={`Full view of ${selectedItem.name}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <ImagePlaceholder
                      aspectRatio="aspect-video"
                      label={selectedItem.name}
                      details={brand === 'mexican'
                        ? `A highly photogenic shot showcasing ${selectedItem.name.toLowerCase()} plated beautifully with Oaxacan decorations.`
                        : `A beautiful sizzling shot of ${selectedItem.name.toLowerCase()} prepared live on the high-heat flat-top griddle.`}
                    />
                  )}

                  {/* Gradient shadow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-black/40 pointer-events-none" />

                  {/* Tags on top left */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 z-10">
                    {selectedItem.tags?.map(tag => (
                      <span
                        key={tag}
                        className="font-mono text-xs uppercase font-bold bg-cream-light/95 text-white px-2.5 py-1 rounded-lg shadow-md tracking-wider backdrop-blur-sm border border-sand-dark/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title overlay in image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                    <span className={`font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full inline-block mb-1.5 ${
                      brand === 'mexican' ? 'bg-terracotta text-white' : 'bg-red-600 text-white'
                    }`}>
                      {selectedItem.category === 'mains' ? (brand === 'mexican' ? '🔥 From the Embers • A las Brazas' : '🔥 Teppanyaki Entrée • Plato Fuerte') :
                       selectedItem.category === 'accompaniments' ? (brand === 'mexican' ? '🌾 Handmade Side • Acompañamiento' : '🥢 Hibachi Side • Guarnición') :
                       (brand === 'mexican' ? '🥤 Agua Fresca • Bebida' : '🍵 Signature Sip • Bebida')}
                    </span>
                    <h3 id="modal-dish-title" className="font-display font-black text-2xl sm:text-3xl text-white drop-shadow-md">
                      {selectedItem.name}
                    </h3>
                  </div>

                  {/* Prev/Next arrows on media */}
                  {filteredItems.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevItem}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-cream-light/80 hover:bg-cream-light text-white flex items-center justify-center transition-all cursor-pointer z-20 shadow-lg border border-sand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                        title="Previous Dish (Left Arrow)"
                        aria-label="Previous dish item"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleNextItem}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-cream-light/80 hover:bg-cream-light text-white flex items-center justify-center transition-all cursor-pointer z-20 shadow-lg border border-sand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                        title="Next Dish (Right Arrow)"
                        aria-label="Next dish item"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Body Details */}
                <div className="p-6 sm:p-8 space-y-6 text-left">
                  {/* Detailed Description */}
                  <div>
                    <h4 className="font-mono text-xs font-extrabold uppercase tracking-widest text-charcoal-light mb-2">
                      {brand === 'mexican' ? 'Culinary Description • Descripción' : 'Teppanyaki Profile • Descripción'}
                    </h4>
                    <p className="font-sans text-sm sm:text-base text-charcoal leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>

                  {/* Flavor & Composition */}
                  {selectedItem.ingredients && selectedItem.ingredients.length > 0 && (
                    <div className="p-4 bg-sand/60 border border-sand-dark/60 rounded-2xl">
                      <h4 className="font-mono text-xs font-extrabold uppercase tracking-wider text-charcoal mb-2.5 flex items-center gap-1.5">
                        <Utensils className={`w-4 h-4 ${accentColor}`} />
                        <span>{brand === 'mexican' ? 'Flavor Composition & Ingredients' : 'Chef Selections & Inclusions'}</span>
                        <span className="text-xs text-charcoal-light font-normal italic">
                          ({brand === 'mexican' ? 'Ingredientes y Composición' : 'Selección de Ingredientes'})
                        </span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedItem.ingredients.map((ing) => (
                          <span
                            key={ing}
                            className={`font-sans text-xs font-semibold px-3 py-1 rounded-xl border flex items-center gap-1.5 ${
                              brand === 'mexican'
                                ? 'text-cactus-light bg-cactus/20 border-cactus/40'
                                : 'text-amber-300 bg-amber-950/40 border-amber-500/40'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 opacity-90" />
                            <span>{ing}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Item counter & actions footer */}
                  <div className="pt-4 border-t border-sand-dark/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs font-mono text-charcoal-light">
                      Dish {currentItemIndex + 1} of {filteredItems.length} in menu
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={handleCloseDish}
                        className="px-4 py-2.5 rounded-xl border border-sand-dark/70 text-charcoal font-semibold text-xs hover:bg-sand transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                      >
                        Back to Menu
                      </button>

                      <a
                        href="#booking"
                        onClick={handleCloseDish}
                        className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl font-bold text-xs text-white flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${buttonBg}`}
                      >
                        <span>Book for Event & Get Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
