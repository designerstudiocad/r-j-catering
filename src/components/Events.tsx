import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO } from '../data';
import { 
  Heart, 
  Crown, 
  Sparkles, 
  Briefcase, 
  Calendar, 
  Users, 
  PhoneCall, 
  ArrowRight, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  Flame,
  PartyPopper,
  Info,
  Image as ImageIcon
} from 'lucide-react';

// Import our beautiful custom generated high-end background images
import weddingCatering from '../assets/images/wedding_catering_1782104211590.jpg';
import holidayParty from '../assets/images/holiday_party_1782104224062.jpg';
import corporateCatering from '../assets/images/corporate_catering_1782104235156.jpg';
import familyFiesta from '../assets/images/family_fiesta_1782104245281.jpg';
import tlayudaImg from '../assets/images/tlayuda_oaxaquena_1781637838252.jpg';
import tacosCarbonImg from '../assets/images/tacos_al_carbon_1781637866615.jpg';
import weddingImg0222 from '../assets/images/IMG_0222.png';
import backyardImg0230 from '../assets/images/IMG_0230.png';
import holidayImg0226 from '../assets/images/IMG_0226.png';
import corporateImg0234 from '../assets/images/IMG_0234.png';
import baptismImg0236 from '../assets/images/IMG_0236.png';
import bachelorsImg0238 from '../assets/images/IMG_0238.png';
import hibachiImg from '../assets/images/IMG_0367.jpeg';
import holidayHibachiPartyImg from '../assets/images/holiday_hibachi_party.png';
import weddingHibachiPartyImg from '../assets/images/wedding_hibachi_party.png';
import corporateHibachiPartyImg from '../assets/images/corporate_hibachi_party.png';
import backyardHibachiPartyImg from '../assets/images/backyard_hibachi_party.png';
import bachelorHibachiPartyImg from '../assets/images/bachelor_hibachi_party.png';
import baptismHibachiPartyImg from '../assets/images/baptism_hibachi_party.png';

interface CustomSlide {
  id: string;
  title: string;
  spanishTitle: string;
  description: string;
  spanishDescription: string;
  image: string;
  badge: string;
  bookingKeyword: string;
  highlights: string[];
  icon: React.ReactNode;
  accent: string;
  customImage?: string;
}

interface EventsProps {
  onSelectEvent?: (title: string) => void;
  brand: 'mexican' | 'hibachi';
}

export default function Events({ onSelectEvent, brand = 'mexican' }: EventsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [slideImageErrors, setSlideImageErrors] = useState<Record<string, boolean>>({});
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);

  const slides: CustomSlide[] = brand === 'mexican' ? [
    {
      id: "weddings",
      title: "Elegant Weddings / Bodas",
      spanishTitle: "Bodas y Quinceañeras Elegantes",
      description: "Transform your special day with continuous open-fire live grilling rigs, premium buffet layouts, and fresh hand-pressed heirloom corn tortillas tailored beautifully to world-class vineyards.",
      spanishDescription: "Diseñamos buffets de gala, parrilla al carbón en vivo y estaciones de tortillas hechas a mano para bodas y quinceañeras en viñedos.",
      image: weddingImg0222,
      badge: "MOMENTS OF LOVE • AÑO 2025/2026",
      bookingKeyword: "Boda / Wedding",
      icon: <Heart className="w-4 h-4 text-gold" />,
      accent: "#FF7A59",
      customImage: weddingImg0222,
      highlights: [
        "Signature live comal tortilla station",
        "Elegant vineyard catering & buffets",
        "Custom consultations & private tastings",
        "Bilingual professional hospitality staff"
      ]
    },
    {
      id: "holidays",
      title: "Holiday Parties & New Year's",
      spanishTitle: "Fiestas Navideñas y Año Nuevo",
      description: "Warm up the end-of-year season with rich slow-cooked three-chili beef birria, hot savory consomé, and traditional Oaxacan black mole. Always accepting last-minute holiday bookings!",
      spanishDescription: "Festeje navidad y fin de año con birria de tres chiles, consomé caliente de la casa y mole oaxaqueño. ¡Reservas de última hora disponibles!",
      image: holidayImg0226,
      badge: "WINTER CHEER • INVIERNO 2025",
      bookingKeyword: "Family Reunion / Fiesta",
      icon: <Flame className="w-4 h-4 text-gold" />,
      accent: "#E15A3E",
      customImage: holidayImg0226,
      highlights: [
        "Traditional Mexican hot spiced punch",
        "Savory slow-roasted Birria de Tres Chiles",
        "Quick corporate or private family setups",
        "Complete warm chafing sets & clean tables"
      ]
    },
    {
      id: "corporate",
      title: "Corporate & Milestones",
      spanishTitle: "Eventos Administrativos y Empresariales",
      description: "Punctual delivery, pristine warming layout equipment, and elite presentation for local corporate lunches, product launches, or company milestone celebrations in Santa Maria.",
      spanishDescription: "Entrega puntual, equipo térmico de alta gama e higiene impecable para almuerzos de negocios y eventos de fin de año.",
      image: corporateImg0234,
      badge: "BUSINESS PARTNERS • CORPORATIVO",
      bookingKeyword: "Corporate & Milestones",
      icon: <Briefcase className="w-4 h-4 text-gold" />,
      accent: "#608556",
      customImage: corporateImg0234,
      highlights: [
        "Convenient automated billing / Tax W9 files",
        "Strict hygiene & temperature control",
        "Flexible head count event packages",
        "Gluten-free & vegetarian-friendly alternatives"
      ]
    },
    {
      id: "birthdays",
      title: "Backyard Fiestas & Birthdays",
      spanishTitle: "Cumpleaños y Reuniones Familiares",
      description: "Sizzle up some joy in your backyard with on-site live charcoal grilling, direct hot comal service, and a colorful high-energy table full of genuine street taco selections.",
      spanishDescription: "Llevamos el sabor de los tacos al carbón directamente a su jardín con tortillas recién infladas en comal de barro y barras de salsas.",
      image: backyardImg0230,
      badge: "VIBRANT LIFE • CREADO EN VIVO",
      bookingKeyword: "Family Reunion / Fiesta",
      icon: <Sparkles className="w-4 h-4 text-gold" />,
      accent: "#FAFAF6",
      customImage: backyardImg0230,
      highlights: [
        "Interactive comal with hot blue & yellow corn masa",
        "Vaporous quesadillas & tender meats grilled live",
        "Endless salsa bar & homemade fresh guacamole",
        "Upbeat and festive family environment"
      ]
    },
    {
      id: "baptisms",
      title: "Baptisms & Sacred Ceremonies",
      spanishTitle: "Bautizos y Sacramentos Familiares",
      description: "Gather generations of family around a comforting spread of traditional Mole Negro, steaming Oaxacan rice, and delightfully sweet house-made bottled Aguas Frescas.",
      spanishDescription: "Celebraciones religiosas con platillos entrañables, mole oaxaqueño tradicional de chocolate negro e higos y aguas frescas de fruta natural.",
      image: baptismImg0236,
      badge: "HEARTFELT HERITAGE • SÍMBOLO FAMILIAR",
      bookingKeyword: "Quinceañera / Quinceanera",
      icon: <Crown className="w-4 h-4 text-gold" />,
      accent: "#DCAE60",
      customImage: baptismImg0236,
      highlights: [
        "Slow-simmered Oaxacan Mole Negro with chicken",
        "Soft family recipe roots passed down",
        "Refreshing artisanal bottled Aguas Frescas",
        "Punctual, friendly and reverent local staff"
      ]
    },
    {
      id: "bachelors",
      title: "Bachelors, Bachelorettes & more",
      spanishTitle: "Despedidas de Soltero/a y Fiestas de Amigos",
      description: "High-energy, fun-filled parties with custom double-braised tacos, crisp craft Michelada setups, and customized open bar services. Wherever you need, we'll feed!",
      spanishDescription: "Tarde de tacos crujientes, mezclas exclusivas para Micheladas y salsas picantes para disfrutar con amigos. ¡Usted decida el lugar!",
      image: bachelorsImg0238,
      badge: "HIGH ENERGY • DIVERSIÓN Y AMIGOS",
      bookingKeyword: "Bachelors & Bachelorette",
      icon: <PartyPopper className="w-4 h-4 text-gold" />,
      accent: "#C54C34",
      customImage: bachelorsImg0238,
      highlights: [
        "Zesty house michelada and lime mixes",
        "Spicy fire-roasted salsas & marinated poultry",
        "Lively, high-energy interactive taco station",
        "Custom flexible party package schedules"
      ]
    }
  ] : [
    {
      id: "weddings",
      title: "Elegant Weddings / Bodas",
      spanishTitle: "Bodas y Recepciones Elegantes",
      description: "Elevate your winery wedding reception with interactive, high-end Teppanyaki action! Give your guests a spectacular theatrical dining experience they will talk about for years.",
      spanishDescription: "Sabor de clase mundial y entretenimiento garantizado para su boda. Estaciones de show teppanyaki en vivo con personal profesional bilingüe.",
      image: weddingHibachiPartyImg,
      badge: "SIZZLING WEDDINGS • EVENTO DE GALA",
      bookingKeyword: "Boda / Wedding",
      icon: <Heart className="w-4 h-4 text-red-500" />,
      accent: "#EF4444",
      customImage: weddingHibachiPartyImg,
      highlights: [
        "Custom multi-meat plated banquets",
        "Interactive live chef stations for wine pairings",
        "Bilingual professional showmen and cooks",
        "Elegant setup tailored for local winery requirements"
      ]
    },
    {
      id: "holidays",
      title: "Holiday Parties & New Year's",
      spanishTitle: "Fiestas Navideñas y Año Nuevo",
      description: "Sizzle up the end-of-year season with high-energy winter hibachi shows, hot delicious fried rice, and savory grilled proteins. Perfect for families celebrating holiday milestones. Last-minute bookings welcome!",
      spanishDescription: "Festeje navidad y fin de año con espectáculos interactivos de parrilla en vivo, arroz frito y deliciosas carnes marinadas.",
      image: holidayHibachiPartyImg,
      badge: "WINTER ENTERTAINMENT • HOLIDAYS",
      bookingKeyword: "Family Reunion / Fiesta",
      icon: <Flame className="w-4 h-4 text-red-500" />,
      accent: "#DC2626",
      customImage: holidayHibachiPartyImg,
      highlights: [
        "Blazing fire show & festive entertainment",
        "Hot, sizzling custom-prepared protein trios",
        "Complete cleanup & indoor-safe mobile ventilation",
        "Special holiday Japanese beverage pairings"
      ]
    },
    {
      id: "corporate",
      title: "Corporate & Milestones",
      spanishTitle: "Eventos Administrativos y Empresariales",
      description: "Break the ice and bond with sizzling food and endless laughter. Punctual, hygienic, and highly entertaining setup for corporate lunches, company retreats, or milestone business galas in Santa Maria.",
      spanishDescription: "¡Llene su evento corporativo de energía, risas y fuego! Servicio impecable, puntual y seguro para comidas empresariales.",
      image: corporateHibachiPartyImg,
      badge: "BUSINESS TEAMBUILDINGS • CORPORATIVO",
      bookingKeyword: "Corporate & Milestones",
      icon: <Briefcase className="w-4 h-4 text-red-500" />,
      accent: "#B45309",
      customImage: corporateHibachiPartyImg,
      highlights: [
        "Highly engaging team building icebreakers",
        "Automated invoicing, Tax W9, and business files",
        "Fully insured safe mobile griddle equipment",
        "Gluten-free, vegetarian, and food allergy alternatives"
      ]
    },
    {
      id: "birthdays",
      title: "Backyard Shows & Birthdays",
      spanishTitle: "Shows de Hibachi en el Jardín",
      description: "Our signature backyard teppanyaki shows! Bring the premium steakhouse theater straight to your lawn with flying rice, fire volcano tricks, egg-catching games, and superb food cooked right before your eyes.",
      spanishDescription: "Espectáculo premium de teppanyaki directamente en su jardín. Volcanes de fuego, lanzamiento de comida y deliciosa carne y camarones.",
      image: backyardHibachiPartyImg,
      badge: "SIZZLING BIRTHDAYS • CREADO EN VIVO",
      bookingKeyword: "Family Reunion / Fiesta",
      icon: <Sparkles className="w-4 h-4 text-red-500" />,
      accent: "#D97706",
      customImage: backyardHibachiPartyImg,
      highlights: [
        "Spectacular fire volcanoes & flying knife juggling",
        "Interactive griddled egg-catching & sake targets",
        "Abundant portions of premium meats & wok-fried rice",
        "Upbeat, engaging, and high-energy chef host"
      ]
    },
    {
      id: "baptisms",
      title: "Baptisms & Sacred Ceremonies",
      spanishTitle: "Bautizos y Celebraciones Familiares",
      description: "Celebrate sacred milestones and gather generations of family around a comforting, lively meal. Our interactive griddle shows entertain kids and grandparents alike, served with fresh, high-quality proteins and signature sauces.",
      spanishDescription: "Celebraciones familiares memorables con espectáculos divertidos para todas las edades, filete mignon, arroz frito y salsas artesanales.",
      image: baptismHibachiPartyImg,
      badge: "FAMILY TRADITION • DIVERSIÓN FAMILIAR",
      bookingKeyword: "Quinceañera / Quinceanera",
      icon: <Crown className="w-4 h-4 text-red-500" />,
      accent: "#EAB308",
      customImage: baptismHibachiPartyImg,
      highlights: [
        "Kid-friendly safe interactive games",
        "Premium grade-A filet mignon and chicken choices",
        "Hand-blended Yum Yum and Ginger sauces included",
        "Warm, respectful, family-first hospitality"
      ]
    },
    {
      id: "bachelors",
      title: "Bachelors, Bachelorettes & more",
      spanishTitle: "Despedidas de Soltero/a y Fiestas",
      description: "High-energy, fun-filled parties with custom hibachi creations, sake-spray challenges, delicious meat trios, and premium Japanese cocktails or refreshments. Wherever you need, we'll feed!",
      spanishDescription: "Festejos de alta energía con sake en spray, jugosos camarones al ajo, filetes premium y entretenimiento picante con amigos.",
      image: bachelorHibachiPartyImg,
      badge: "HIGH ENERGY • ADRENALINA Y AMIGOS",
      bookingKeyword: "Bachelors & Bachelorette",
      icon: <PartyPopper className="w-4 h-4 text-red-500" />,
      accent: "#DC2626",
      customImage: bachelorHibachiPartyImg,
      highlights: [
        "Exciting sake-spray and sauce-catch games",
        "Trio combos: Steak, Chicken, and Pacific Shrimp",
        "Zesty Japanese ginger-lime refreshing drinks",
        "Customized playlists & upbeat party atmosphere"
      ]
    }
  ];

  // Autoplay functionality with cleanup
  useEffect(() => {
    if (isAutoplay) {
      autoplayTimer.current = setInterval(() => {
        setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }, 6000);
    }

    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    };
  }, [isAutoplay, slides.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleSelectEvent = (eventTitle: string, keyword: string) => {
    localStorage.setItem('rj_selected_event_type', keyword);
    
    // Auto-populate event select element if rendered
    const eventSelect = document.getElementById('event-type-select') as HTMLSelectElement;
    if (eventSelect) {
      for (let i = 0; i < eventSelect.options.length; i++) {
        if (eventSelect.options[i].text.toLowerCase().includes(keyword.split(' ')[0].toLowerCase())) {
          eventSelect.selectedIndex = i;
          eventSelect.dispatchEvent(new Event('change', { bubbles: true }));
          break;
        }
      }
    }
    
    if (onSelectEvent) {
      onSelectEvent(eventTitle);
    }
    
    // Scroll smoothly to booking section
    const bookingSection = document.getElementById('get-quote');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentSlide = slides[currentIndex];

  return (
    <section 
      id="events" 
      className="relative py-24 bg-cream-light overflow-hidden transition-colors duration-500"
      onMouseEnter={() => setIsAutoplay(false)}
      onMouseLeave={() => setIsAutoplay(true)}
    >
      {/* Dynamic Background Colored Glow reflecting the active slide accent */}
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 opacity-20"
        style={{ backgroundColor: currentSlide.accent }}
      />
      
      {/* Background patterned map grids */}
      <div className="absolute inset-0 bg-grid-lace opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          {brand === 'mexican' ? (
            <>
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF7A59] font-extrabold bg-[#FF7A59]/10 px-4 py-1.5 rounded-full">
                Our Services • Nuestros Servicios
              </span>
              <h2 className="font-display font-black text-3xl sm:text-5xl text-charcoal mt-5 mb-2 tracking-tight">
                We Create Unforgettable Moments
              </h2>
              <p className="font-script text-2xl sm:text-3.5xl text-terracotta-light italic mb-4">
                Creamos Momentos Inolvidables
              </p>
              <div className="w-16 h-0.5 bg-terracotta mx-auto mb-5" />
              <p className="font-sans text-xs sm:text-sm text-charcoal-light leading-relaxed">
                From spectacular vineyard weddings and corporate milestones to cheerful backyard birthday feeds, we serve Oaxacan fire, smoke, and smiles. Direct comales, hot handmade tortillas, and pure celebration.
              </p>
              <div className="mt-4 p-3 bg-cactus/10 border border-cactus/20 rounded-xl">
                <p className="font-sans text-xs sm:text-sm font-semibold text-charcoal">
                  ✨ We happily cater absolutely any type of event, custom party, or gathering—no concept or crowd size is too unique, we do it all!
                </p>
                <p className="font-sans text-[11px] sm:text-xs text-cactus-light/90 italic mt-0.5">
                  (Con gusto atendemos cualquier tipo de evento, fiesta personalizada o celebración especial. ¡Hacemos de todo!)
                </p>
              </div>
            </>
          ) : (
            <>
              <span className="font-mono text-xs uppercase tracking-widest text-red-500 font-extrabold bg-red-500/10 px-4 py-1.5 rounded-full">
                Interactive Shows • Shows Interactivos
              </span>
              <h2 className="font-display font-black text-3xl sm:text-5xl text-charcoal mt-5 mb-2 tracking-tight">
                Theatrical Grilling Experiences
              </h2>
              <p className="font-script text-2xl sm:text-3.5xl text-red-500 italic mb-4">
                Experiencias de Parrilla Teatrales
              </p>
              <div className="w-16 h-0.5 bg-red-600 mx-auto mb-5" />
              <p className="font-sans text-xs sm:text-sm text-charcoal-light leading-relaxed">
                From backyard birthday celebrations to elegant vineyard weddings and corporate gatherings, our professional chefs deliver premium fire-flamed teppanyaki entertainment and pristine food direct to you.
              </p>
              <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <p className="font-sans text-xs sm:text-sm font-semibold text-charcoal">
                  ✨ We perform backyard chef shows for any party size or style! From romantic dinners for two to corporate feeds for hundreds, our griddle shows are absolute crowd-pleasers!
                </p>
                <p className="font-sans text-[11px] sm:text-xs text-amber-500/90 italic mt-0.5">
                  (¡Ofrecemos espectáculos de chef para cualquier tamaño o estilo de fiesta! Desde cenas románticas de pareja hasta eventos corporativos masivos, ¡nuestro show deleita a todos!)
                </p>
              </div>
            </>
          )}
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {slides.map((slide, sIdx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentIndex(sIdx)}
              className={`flex items-center gap-2 px-3.5 sm:px-5 py-2.5 rounded-xl font-mono text-[10px] sm:text-xs tracking-wider uppercase font-extrabold border transition-all duration-300 ${
                currentIndex === sIdx
                  ? 'bg-sand border-gold text-gold shadow-lg shadow-black/40 scale-105'
                  : 'bg-cream/40 border-sand-dark text-charcoal-light hover:text-charcoal hover:bg-cream/80'
              }`}
            >
              {slide.icon}
              <span className="hidden xs:inline">{slide.title.split(' / ')[0]}</span>
              <span className="xs:hidden">{slide.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Main Cinematic Slideshow Screen with Framer Motion AnimatePresence */}
        <div className="relative bg-cream border border-sand-dark rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
            
            {/* Visual Cinematic Left-Side Frame */}
            <div className="lg:col-span-7 relative h-[280px] sm:h-[350px] lg:h-full overflow-hidden group select-none">
              
              {/* Slider image component */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 1.01 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="absolute inset-0 w-full h-full"
                >
                  {(currentSlide.customImage || currentSlide.image) ? (
                    <div className="w-full h-full relative overflow-hidden group select-none">
                      {/* Subtle gradient overlay to match our dark luxurious palette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/30 z-10" />
                      
                      <img
                        src={currentSlide.customImage || currentSlide.image}
                        alt={currentSlide.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-[10s] ease-out scale-102 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full bg-[#1c1918] flex flex-col items-center justify-center p-6 relative overflow-hidden">
                      {/* Decorative abstract soft glows */}
                      <div 
                        className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-30 transition-colors duration-[1000ms]"
                        style={{ backgroundColor: currentSlide.accent }}
                      />
                      <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-terracotta/10 rounded-full blur-3xl opacity-20" />
                      
                      {/* Dashed Border Panel */}
                      <div className="relative w-full h-full border-2 border-dashed border-sand/20 rounded-2xl flex flex-col items-center justify-center p-4 text-center bg-[#151312]/75 backdrop-blur-sm">
                        {/* Animated Gold Ring with Icon */}
                        <div className="relative mb-3 flex items-center justify-center">
                          <div className="absolute inset-0 w-12 h-12 rounded-full bg-gold/5 animate-ping opacity-50" />
                          <div className="w-12 h-12 rounded-full bg-sand/10 border border-gold/30 flex items-center justify-center shadow-lg relative z-10 text-gold/90">
                            <ImageIcon className="w-6 h-6 animate-pulse" />
                          </div>
                        </div>

                        {/* Header and Details */}
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B3937C] font-extrabold bg-[#1e1b1a] border border-sand/15 px-2.5 py-0.5 rounded-full mb-2">
                          Photo Placeholder • Slide {slides.indexOf(currentSlide) + 1}
                        </span>
                        
                        <h4 className="font-display font-black text-sm sm:text-base text-cream-light mb-1 uppercase tracking-wider">
                          {currentSlide.title.split(' / ')[0]} Visual
                        </h4>
                        <p className="font-sans text-[10px] text-charcoal-light max-w-[240px] leading-relaxed opacity-85">
                          {brand === 'mexican' ? 'Exquisite live wood-fired cooking & hand-pressed tortilla showcase.' : 'Amazing live griddle theatrical show and food.'}
                        </p>

                        <div className="mt-3 flex gap-1.5 justify-center items-center font-mono text-[8px] text-gold/80 font-bold bg-[#1d1b1a] px-2.5 py-0.5 rounded border border-sand/10">
                          <Sparkles className="w-2.5 h-2.5 text-gold shrink-0 animate-spin-slow" />
                          <span>PREMIUM CATERING GALLERY</span>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-4 left-4 z-20 max-w-xs bg-[#1C1A19]/95 backdrop-blur-md p-3.5 rounded-2xl border border-sand/15 shadow-xl">
                <p className="font-mono text-[8px] text-gold uppercase tracking-widest font-extrabold mb-1">
                  Catering Style • Estilo
                </p>
                <p className="font-sans text-xs text-white font-extrabold leading-relaxed flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 bg-[#4ADE80] rounded-full" />
                  {brand === 'mexican' ? 'Direct clay comal & charcoal grill' : 'Interactive show & sizzling griddle'}
                </p>
              </div>

              {/* Chevrons overlays inside the visual frame */}
              <div className="absolute bottom-4 right-4 z-20 flex gap-2">
                <button
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-full bg-[#1C1A19]/95 hover:bg-black/95 border border-sand/15 text-gold flex items-center justify-center shadow-lg transition-all active:scale-90 cursor-pointer"
                  title="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-9 h-9 rounded-full bg-[#1C1A19]/95 hover:bg-black/95 border border-sand/15 text-gold flex items-center justify-center shadow-lg transition-all active:scale-90 cursor-pointer"
                  title="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Structured Info Right-Side Frame */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-sand-dark/60 bg-[#1C1A19]/80 backdrop-blur-sm relative z-20">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="space-y-6"
                >
                  {/* Decorative slide number flag */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#B3937C] font-extrabold bg-sand px-3 py-1 rounded-lg border border-sand-dark">
                      {currentSlide.badge}
                    </span>
                    <span className="font-mono text-xs text-charcoal/40 font-bold">
                      Slide 0{slides.indexOf(currentSlide) + 1} / 0{slides.length}
                    </span>
                  </div>

                  {/* Main Titles */}
                  <div>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-charcoal leading-none tracking-tight">
                      {currentSlide.title}
                    </h3>
                    <p className="font-script text-xl text-gold italic block mt-1.5 leading-none">
                      {currentSlide.spanishTitle}
                    </p>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-2.5">
                    <p className="font-sans text-xs sm:text-sm text-charcoal-light leading-relaxed">
                      {currentSlide.description}
                    </p>
                    <p className="font-sans text-xs italic text-charcoal-light/65 leading-relaxed pl-3 border-l-2 border-sand-dark">
                      {currentSlide.spanishDescription}
                    </p>
                  </div>

                  {/* Curated highlights checklist */}
                  <div className="space-y-2.5 pt-2">
                    <h4 className="font-mono text-[9px] uppercase tracking-widest text-[#B3937C] font-extrabold">
                      What is Included • ¿Qué Incluye? Well-planned features:
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {currentSlide.highlights.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-charcoal">
                          <Check className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                          <span className="font-sans text-[11px] leading-relaxed text-charcoal-light font-medium">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

              {/* Action Red Button with GLOW on hover */}
              <div className="mt-8 pt-6 border-t border-sand-dark/60">
                <button
                  onClick={() => handleSelectEvent(currentSlide.title, currentSlide.bookingKeyword)}
                  className="w-full inline-flex items-center justify-between bg-chili text-white font-extrabold py-4 px-6 rounded-xl border border-red-500/20 shadow-md shadow-chili/30 transform transition-all duration-300 hover:bg-red-500 hover:shadow-[0_0_25px_rgba(239,68,68,0.85)] hover:-translate-y-0.5 active:scale-95 text-left cursor-pointer group"
                >
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm uppercase tracking-wider font-extrabold text-white leading-none">
                      Select {currentSlide.title.split(' / ')[0]}
                    </span>
                    <span className="text-[10px] opacity-80 font-normal italic mt-1 leading-none text-white/90">
                      (Solicitar Cotización Directa)
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono tracking-wider font-bold">
                      Book!
                    </span>
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Elegant Bottom Vineyard Live Station Banner */}
        <div className="mt-14 bg-cream border border-sand-dark rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.5)] text-left">
          <div className={`absolute left-0 inset-y-0 w-2 ${brand === 'mexican' ? 'bg-cactus' : 'bg-red-600'}`} />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 bg-sand border border-sand-dark px-3 py-1.5 rounded-full mb-4">
                <span className={`w-2 h-2 rounded-full ${brand === 'mexican' ? 'bg-cactus animate-pulse' : 'bg-red-500 animate-pulse'}`} />
                <span className={`font-mono text-[10px] uppercase tracking-widest font-extrabold ${brand === 'mexican' ? 'text-cactus-light' : 'text-red-500'}`}>
                  {brand === 'mexican' ? '📍 Santa Maria Valley & Nipomo Vineyards' : '📍 Santa Maria, Orcutt, & Nipomo Shows'}
                </span>
              </div>
              
              <h3 className="font-display font-black text-2xl sm:text-3.5xl text-charcoal tracking-tight leading-tight">
                {brand === 'mexican' ? 'Planning a vineyard celebration?' : 'Ready for a Backyard Fire Show?'}
              </h3>
              <p className={`font-script text-xl sm:text-2xl italic block mt-1.5 mb-3 ${brand === 'mexican' ? 'text-gold' : 'text-red-500'}`}>
                {brand === 'mexican' ? '¿Planeando una boda o fiesta en los viñedos locales?' : '¿Listo para un Espectáculo de Fuego en su Jardín?'}
              </p>
              
              <p className="font-sans text-xs sm:text-sm text-charcoal-light leading-relaxed max-w-2xl">
                {brand === 'mexican' 
                  ? "We design elegant buffet setups, authentic running comales, and traditional salsa bars matching high-end winery backdrops beautifully. Let's arrange a consultation!"
                  : "We bring mobile high-heat flat-top griddles, certified premium steakhouse meats, and full theatrical interactive chef shows to your backyard or estate. Let's arrange your booking!"}
              </p>
            </div>
            
            <div className="lg:col-span-4 flex flex-col gap-3 w-full">
              <button
                onClick={() => handleSelectEvent(brand === 'mexican' ? 'Boda / Wedding' : 'Family Reunion / Fiesta', brand === 'mexican' ? 'Boda / Wedding' : 'Family Reunion / Fiesta')}
                className={`w-full text-center text-white font-black px-5 py-4 rounded-xl transition-all duration-300 flex flex-col items-center justify-center leading-tight shadow-md cursor-pointer border ${
                  brand === 'mexican'
                    ? 'bg-[#E15A3E] hover:bg-chili hover:shadow-[0_0_20px_rgba(225,90,62,0.6)] border-[#FA9E80]/15'
                    : 'bg-red-600 hover:bg-red-500 hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] border-red-500/15'
                }`}
              >
                <span className="text-sm font-extrabold uppercase tracking-wide text-white">
                  {brand === 'mexican' ? 'Reserve My Occasion' : 'Book a Hibachi Show'}
                </span>
                <span className="text-[10px] opacity-85 font-normal text-white mt-0.5">
                  {brand === 'mexican' ? '(Reservar Mi Fecha)' : '(Reservar Show de Hibachi)'}
                </span>
              </button>
              
              <a
                href={`tel:${BUSINESS_INFO.phoneFormatted}`}
                className="w-full bg-sand hover:bg-sand-dark text-center text-[#FAFAF6] hover:text-gold font-semibold px-5 py-3 rounded-xl border border-sand-dark transition-all duration-300 flex flex-col items-center justify-center gap-0.5"
              >
                <div className="flex items-center gap-1.5 justify-center leading-none">
                  <PhoneCall className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span className="text-xs font-bold">Call Us: {BUSINESS_INFO.phone}</span>
                </div>
                <span className="text-[9px] opacity-70 font-normal leading-none text-charcoal-light">(Llamar Directo)</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
