import React, { useState, useEffect } from 'react';
import { CalendarDays, Clock, MapPin, Users, Utensils, Sparkles, Check, AlertTriangle, ArrowRight, ShieldCheck, Flame, HeartHandshake, Instagram } from 'lucide-react';
import { CustomCateringBooking } from '../types';
import { addBooking } from '../firebase';
import { BUSINESS_INFO, HIBACHI_BUSINESS_INFO } from '../data';

export interface MeatOption {
  id: string;
  name: string;
  spanishName: string;
  description: string;
}

export const MEAT_OPTIONS: MeatOption[] = [
  { id: 'asada', name: 'Artesanal Carne Asada', spanishName: 'Carne Asada', description: 'Premium thin-cut beef marinated in citrus juices, garlic, and Oaxacan rubs, seared over live charcoal' },
  { id: 'pastor', name: 'Classic Al Pastor', spanishName: 'Al Pastor con Piña', description: 'Guajillo-achiote spiced pork sliced thin and griddled with roasted sweet pineapple' },
  { id: 'chorizo', name: 'Chorizo Oaxaqueño', spanishName: 'Chorizo Oaxaqueño', description: 'House-recipe minced artisanal pork sausage spiced with toasted ancho chiles and fresh garlic' },
  { id: 'pollo-asado', name: 'Pollo Asado', spanishName: 'Pollo Asado', description: 'Tender chicken thighs marinated in citrus achiote and fresh Mexican oregano' },
  { id: 'fajitas-pollo', name: 'Sizzling Fajitas de Pollo', spanishName: 'Fajitas de Pollo', description: 'Thick chicken breast sautéed with sweet bell peppers, caramelized onions, and garlic' },
  { id: 'quesabirria', name: 'Crispy Quesabirria', spanishName: 'Quesabirria con Consomé', description: 'Slow-braised beef birria folded in toasted corn tortillas with molten cheese and savory consomé broth' },
  { id: 'shrimp', name: 'Camarones al Mojo de Ajo', spanishName: 'Camarones al Mojo', description: 'Plump Pacific shrimp sautéed in real butter, garlic flakes, and fresh lime juice' },
  { id: 'lengua', name: 'Tender Lengua de Res', spanishName: 'Lengua de Res', description: 'Slow-simmered melt-in-your-mouth gourmet beef tongue gently seared on the hot grill' }
];

export interface AguaOption {
  id: string;
  name: string;
  spanishName: string;
  description: string;
}

export const AGUAS_OPTIONS: AguaOption[] = [
  { id: 'horchata', name: 'Horchata', spanishName: 'Horchata Tradicional', description: 'Creamy white rice milk sweetened with cinnamon, vanilla, and garnished with melon & pecans' },
  { id: 'mango', name: 'Mango', spanishName: 'Agua de Mango', description: 'Rich tropical blend of ripe golden mangoes and pure cane sugar' },
  { id: 'jamaica', name: 'Jamaica', spanishName: 'Agua de Jamaica', description: 'Tart and refreshing ruby-red flower tea brewed from organic hibiscus petals' },
  { id: 'lime', name: 'Key Lime / Limonada', spanishName: 'Limonada con Menta', description: 'Fresh-squeezed local key lime juice with hand-plucked garden mint leaves' },
  { id: 'pineapple', name: 'Pineapple (Piña)', spanishName: 'Agua de Piña', description: 'Sweet, vibrant, and frothy tropical water blended with fresh golden pineapples' },
  { id: 'tamarindo', name: 'Tamarindo', spanishName: 'Agua de Tamarindo', description: 'Slow-boiled natural tamarind pods hand-strained for the authentic sweet and tangy taste' },
  { id: 'melon', name: 'Cantaloupe Melon', spanishName: 'Agua de Melón', description: 'Smooth, velvety, and refreshing pure cantaloupe melon splash' }
];

interface BookAndQuoteProps {
  brand?: 'mexican' | 'hibachi';
}

export default function BookAndQuote({ brand = 'mexican' }: BookAndQuoteProps) {
  const currentBusinessInfo = brand === 'mexican' ? BUSINESS_INFO : HIBACHI_BUSINESS_INFO;

  // Form Fields State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerInstagram, setCustomerInstagram] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventStartTime, setEventStartTime] = useState('17:00');
  const [eventEndTime, setEventEndTime] = useState('20:00');
  const [eventAddress, setEventAddress] = useState('');
  const [guestCount, setGuestCount] = useState<number | ''>(30);
  
  // Custom Catering Choices state
  const [baseStyle, setBaseStyle] = useState<'tacos-only' | 'tacos-rice-beans-aguas'>('tacos-rice-beans-aguas');
  const [hibachiPackage, setHibachiPackage] = useState<'option1' | 'option2' | 'option3'>('option1');
  const [selectedMeats, setSelectedMeats] = useState<string[]>([]);
  const [selectedAguas, setSelectedAguas] = useState<string[]>([]);
  
  const [specialRequests, setSpecialRequests] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [latestBooking, setLatestBooking] = useState<CustomCateringBooking | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Initialize selected meats and waters when brand changes
  useEffect(() => {
    if (brand === 'mexican') {
      setSelectedMeats(['asada', 'pastor', 'chorizo', 'pollo-asado']);
      setSelectedAguas(['horchata', 'jamaica']);
    } else {
      setSelectedMeats(['ny-steak', 'chicken', 'shrimp']);
      setSelectedAguas([]);
    }
  }, [brand]);

  // Handle Meat Selection (up to 4)
  const handleMeatToggle = (meatId: string) => {
    if (selectedMeats.includes(meatId)) {
      if (selectedMeats.length > 1) {
        setSelectedMeats(selectedMeats.filter(id => id !== meatId));
      }
    } else {
      if (selectedMeats.length < 4) {
        setSelectedMeats([...selectedMeats, meatId]);
      }
    }
  };

  // Handle Agua Fresca Selection (up to 3)
  const handleAguaToggle = (aguaId: string) => {
    if (selectedAguas.includes(aguaId)) {
      if (selectedAguas.length > 1) {
        setSelectedAguas(selectedAguas.filter(id => id !== aguaId));
      }
    } else {
      if (selectedAguas.length < 3) {
        setSelectedAguas([...selectedAguas, aguaId]);
      }
    }
  };

  // Handle Booking & Quote Request Submission
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) return;
    if (brand === 'mexican' && selectedMeats.length === 0) return;

    setIsSubmitting(true);
    const bookingId = 'RJ-' + Math.floor(100000 + Math.random() * 900000);
    const nowStr = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const category = brand === 'hibachi' ? 'hibachi' : 'oaxacan';
    const cleanIg = customerInstagram.trim().replace(/^@/, '');

    const newBookingData = {
      date: eventDate,
      category: category as 'hibachi' | 'oaxacan',
      brand: brand,
      customerName,
      phone: customerPhone,
      customerPhone,
      customerEmail,
      customerInstagram: cleanIg ? `@${cleanIg}` : undefined,
      instagram: cleanIg ? `@${cleanIg}` : undefined,
      time: eventStartTime,
      eventDate,
      eventStartTime,
      eventEndTime,
      eventAddress,
      guestCount: typeof guestCount === 'number' && guestCount > 0 ? guestCount : 30,
      eventType: brand === 'hibachi' ? 'Hibachi Private Event' : 'Oaxacan Catering Feast',
      depositStatus: 'pending' as const,
      notes: brand === 'hibachi' ? `${specialRequests} (Package: ${hibachiPackage})` : specialRequests,
      addedBy: 'Customer Quote Request',
      baseStyle: brand === 'mexican' ? baseStyle : hibachiPackage,
      selectedMeats: brand === 'mexican' ? selectedMeats : (
        hibachiPackage === 'option1' ? ['New York Steak', 'Chicken', 'Shrimp'] :
        hibachiPackage === 'option2' ? ['New York Steak', 'Chicken', 'Shrimp', 'Scallops'] :
        ['New York Steak', 'Chicken', 'Shrimp', 'Scallops', 'Lobster']
      ),
      selectedAguas: brand === 'mexican' && baseStyle === 'tacos-rice-beans-aguas' ? selectedAguas : [],
      serviceType: 'live-chef' as const,
      specialRequests: brand === 'hibachi' ? `${specialRequests} (Package: ${hibachiPackage})` : specialRequests,
      status: 'pending' as const,
      submittedAt: nowStr
    };

    try {
      const docId = await addBooking(newBookingData as any);
      const newBooking = { ...newBookingData, id: docId || bookingId };
      setLatestBooking(newBooking as CustomCateringBooking);
      setIsSubmitted(true);

      // Trigger automatic confirmation email to customer
      if (customerEmail) {
        fetch('/api/send-confirmation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...newBooking,
            bookingId: docId || bookingId
          })
        }).catch(err => console.warn('Could not dispatch confirmation email:', err));
      }
    } catch (e) {
      console.error('Error submitting quote request to Firestore:', e);
      setLatestBooking({ ...newBookingData, id: bookingId } as CustomCateringBooking);
      setIsSubmitted(true);

      if (customerEmail) {
        fetch('/api/send-confirmation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...newBookingData,
            bookingId
          })
        }).catch(err => console.warn('Could not dispatch confirmation email:', err));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFlow = () => {
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setCustomerInstagram('');
    setEventDate('');
    setEventStartTime('17:00');
    setEventEndTime('20:00');
    setEventAddress('');
    setSpecialRequests('');
    setTermsAccepted(false);
    if (brand === 'mexican') {
      setSelectedMeats(['asada', 'pastor', 'chorizo', 'pollo-asado']);
      setSelectedAguas(['horchata', 'jamaica']);
    }
    setLatestBooking(null);
    setIsSubmitted(false);
  };

  const getBaseStyleLabel = () => {
    if (brand === 'mexican') {
      return baseStyle === 'tacos-only' ? 'Standard Tacos Only' : 'Complete Buffet Feast';
    }
    return hibachiPackage === 'option1' ? 'Classic Trio (Steak, Chicken, Shrimp)' :
           hibachiPackage === 'option2' ? 'Deluxe Surf & Turf (Steak, Chicken, Shrimp, Scallops)' :
           'Imperial Luxury Feast (Steak, Chicken, Shrimp, Scallops, Lobster)';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 relative">
      
      {/* Header Banner */}
      <div className="text-center mb-8">
        <h2 className="font-display text-4xl sm:text-5xl text-charcoal font-bold tracking-tight">
          {brand === 'mexican' ? 'Request Booking & Custom Quote' : 'Request Private Hibachi Show & Quote'}
        </h2>
        <p className="font-sans text-xs sm:text-sm text-cactus-light uppercase tracking-widest mt-2 font-semibold max-w-2xl mx-auto">
          {brand === 'mexican'
            ? 'Design your custom Oaxacan feast, customize your meats & drinks, and request your date & personalized quote'
            : 'Customize your private teppanyaki backyard show, select your proteins, and request your custom event quote'}
        </p>
      </div>

      {/* Confirmation View */}
      {isSubmitted ? (
        <div className="max-w-2xl mx-auto bg-cream border border-sand-dark/60 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6 text-center animate-[fadeIn_0.3s_ease-out]">
          <div className="w-16 h-16 bg-cactus/20 text-cactus rounded-full flex items-center justify-center mx-auto shadow-inner">
            <Check className="w-8 h-8 text-cactus-light animate-bounce" />
          </div>
          
          <div>
            <h3 className="font-display text-2xl sm:text-3xl text-charcoal font-black tracking-tight">
              Booking Request Received!
            </h3>
            <p className="font-sans text-xs text-cactus-light uppercase tracking-widest mt-1.5 font-bold">
              Inquiry Reference ID: {latestBooking?.id}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
              <span className="text-[10px] bg-cactus/15 border border-cactus/30 text-cactus-light font-mono font-bold uppercase px-3 py-1 rounded-full">
                Status: Inquiry Logged & Under Review
              </span>
              <span className="text-[10px] bg-amber-500/15 border border-amber-500/30 text-amber-600 font-mono font-bold uppercase px-3 py-1 rounded-full flex items-center gap-1">
                ⏱️ Contacting You in 24–48 Hours
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-charcoal-light leading-relaxed max-w-lg mx-auto">
            Muchísimas gracias, <strong>{latestBooking?.customerName}</strong>! We have received your inquiry. Our event coordinator will review your selections and date availability, and contact you directly in the next <strong>24–48 hours</strong> with a personalized quote.
          </p>

          <div className="bg-sand border border-sand-dark/60 p-5 rounded-2xl max-w-md mx-auto space-y-2 text-xs text-left text-charcoal">
            <p className="font-bold border-b border-sand-dark/50 pb-2 text-white mb-2 uppercase tracking-wide flex items-center gap-2">
              <span className={brand === 'mexican' ? 'text-terracotta' : 'text-red-500'}>📋</span> 
              Your Custom Catering Summary
            </p>
            <p>• <strong className="text-charcoal-light">Catering Package:</strong> <span className="text-white font-medium">{getBaseStyleLabel()}</span></p>
            <p>• <strong className="text-charcoal-light">Requested Date:</strong> <span className={`font-semibold ${brand === 'mexican' ? 'text-terracotta' : 'text-red-400'}`}>{latestBooking?.eventDate} @ {latestBooking?.eventStartTime} - {latestBooking?.eventEndTime}</span></p>
            <p>• <strong className="text-charcoal-light">Guest Count:</strong> <span className="text-white font-medium">{latestBooking?.guestCount} guests</span></p>
            
            {latestBooking?.customerInstagram && (
              <p>• <strong className="text-charcoal-light">Instagram Handle:</strong> <span className="text-pink-400 font-medium">{latestBooking.customerInstagram}</span></p>
            )}

            {brand === 'mexican' && latestBooking?.selectedMeats && (
              <p>• <strong className="text-charcoal-light">Meats Selected:</strong> <span className="text-white font-medium">
                {latestBooking.selectedMeats.map(m => MEAT_OPTIONS.find(mo => mo.id === m)?.name.split(' (')[0] || m).join(', ')}
              </span></p>
            )}

            {brand === 'mexican' && latestBooking?.selectedAguas && latestBooking.selectedAguas.length > 0 && (
              <p>• <strong className="text-charcoal-light">Aguas Frescas:</strong> <span className="text-cactus-light font-medium">
                {latestBooking.selectedAguas.map(a => AGUAS_OPTIONS.find(ao => ao.id === a)?.name.split(' (')[0] || a).join(', ')}
              </span></p>
            )}

            <p>• <strong className="text-charcoal-light">Service Format:</strong> <span className="text-white font-medium">
              {brand === 'mexican' ? 'Live On-Site Comal Chef & Full Setup' : 'Live On-Site Teppanyaki Chef Show'}
            </span></p>
            <p>• <strong className="text-charcoal-light">Event Location:</strong> <span className="text-white font-medium">{latestBooking?.eventAddress}</span></p>
          </div>

          <div className="pt-2">
            <button
              onClick={resetFlow}
              className="bg-sand hover:bg-sand-dark border border-sand-dark text-white font-semibold text-xs py-3 px-6 rounded-xl shadow active:scale-95 transition-all cursor-pointer"
            >
              Submit Another Quote Request
            </button>
          </div>

          <div className="bg-sand/30 border border-sand-dark/60 rounded-2xl p-4 text-center max-w-lg mx-auto space-y-1 text-xs">
            <p className="text-white font-bold flex items-center justify-center gap-1.5">
              <span>🕒</span> Next Steps
            </p>
            <p className="text-charcoal-light leading-relaxed text-[11px] sm:text-xs">
              We will contact you in the next <strong>24–48 hours</strong> via phone or email to finalize your date and pricing details. No deposit or payment is required today!
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left animate-[fadeIn_0.3s_ease-out]">
          
          {/* Left Column: Intake Details Form */}
          <form onSubmit={handleBookingSubmit} className="lg:col-span-8 bg-cream border border-sand-dark/55 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto custom-scrollbar lg:sticky lg:top-28 pr-2 sm:pr-4">
            <div className="border-b border-sand-dark/60 pb-3">
              <h3 className="font-display text-xl text-charcoal font-bold flex items-center gap-2">
                <CalendarDays className={`w-5 h-5 ${brand === 'mexican' ? 'text-terracotta' : 'text-red-500'}`} />
                {brand === 'mexican' ? 'Custom Catering Reservation & Quote Request' : 'Teppanyaki Show Reservation & Quote Request'}
              </h3>
              <p className="font-sans text-xs text-charcoal-light mt-1">
                {brand === 'mexican' 
                  ? 'Select your guest count, package style, authentic meats, and fresh aguas frescas for your personalized proposal.'
                  : 'Select your guest count, teppanyaki package tier, and event details for your custom hibachi show quote.'}
              </p>
            </div>

            {/* SECTION 1: CONTACT DETAILS */}
            <div className="space-y-4">
              <h4 className={`font-display text-sm font-bold border-b border-sand-dark/40 pb-1 uppercase tracking-wide ${brand === 'mexican' ? 'text-terracotta' : 'text-red-400'}`}>
                1. Contact Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                  <label htmlFor="quote-customer-name" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                    Your Full Name <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-customer-name"
                    type="text"
                    required
                    aria-required="true"
                    className={`w-full text-xs font-semibold bg-cream-light text-white placeholder-charcoal-light/60 border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 transition-all ${
                      brand === 'mexican' ? 'focus-visible:border-terracotta focus-visible:ring-terracotta' : 'focus-visible:border-red-500 focus-visible:ring-red-500'
                    }`}
                    placeholder="e.g. Liam Henderson"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label htmlFor="quote-customer-phone" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                    Phone Number <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-customer-phone"
                    type="tel"
                    required
                    aria-required="true"
                    className={`w-full text-xs font-semibold bg-cream-light text-white placeholder-charcoal-light/60 border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 transition-all ${
                      brand === 'mexican' ? 'focus-visible:border-terracotta focus-visible:ring-terracotta' : 'focus-visible:border-red-500 focus-visible:ring-red-500'
                    }`}
                    placeholder="e.g. (805) 555-0199"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label htmlFor="quote-customer-email" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                    Email Address <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-customer-email"
                    type="email"
                    required
                    aria-required="true"
                    className={`w-full text-xs font-semibold bg-cream-light text-white placeholder-charcoal-light/60 border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 transition-all ${
                      brand === 'mexican' ? 'focus-visible:border-terracotta focus-visible:ring-terracotta' : 'focus-visible:border-red-500 focus-visible:ring-red-500'
                    }`}
                    placeholder="e.g. example@gmail.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                  />
                </div>

                {/* Optional Instagram Handle */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label htmlFor="quote-customer-instagram" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-pink-400" aria-hidden="true" />
                      <span>Instagram Handle</span>
                    </label>
                    <span className="text-xs text-charcoal-light font-medium">Optional</span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3 text-xs text-charcoal-light font-semibold select-none" aria-hidden="true">@</span>
                    <input
                      id="quote-customer-instagram"
                      type="text"
                      className={`w-full text-xs font-semibold bg-cream-light text-white placeholder-charcoal-light/60 border border-sand-dark rounded-xl p-3 pl-8 focus-visible:outline-none focus-visible:ring-2 transition-all ${
                        brand === 'mexican' ? 'focus-visible:border-terracotta focus-visible:ring-terracotta' : 'focus-visible:border-red-500 focus-visible:ring-red-500'
                      }`}
                      placeholder="your_instagram_handle"
                      value={customerInstagram}
                      onChange={(e) => setCustomerInstagram(e.target.value.replace(/^@/, ''))}
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* SECTION 2: SCHEDULING DETAILS */}
            <div className="space-y-4">
              <h4 className={`font-display text-sm font-bold border-b border-sand-dark/40 pb-1 uppercase tracking-wide ${brand === 'mexican' ? 'text-terracotta' : 'text-red-400'}`}>
                2. Logistics & Event Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Event Date */}
                <div className="space-y-1">
                  <label htmlFor="quote-event-date" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                    Requested Event Date <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-event-date"
                    type="date"
                    required
                    aria-required="true"
                    className="w-full text-xs font-semibold bg-cream-light text-white border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:border-terracotta transition-all"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                  />
                </div>

                {/* Guest Count */}
                <div className="space-y-1">
                  <label htmlFor="quote-guest-count" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                    Estimated Guest Count <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-guest-count"
                    type="number"
                    min="1"
                    max="1000"
                    placeholder="e.g. 30"
                    required
                    aria-required="true"
                    className="w-full text-xs font-semibold bg-cream-light text-white placeholder-charcoal-light/60 border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:border-terracotta transition-all"
                    value={guestCount === '' ? '' : guestCount}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '') {
                        setGuestCount('');
                      } else {
                        const parsed = parseInt(val, 10);
                        setGuestCount(isNaN(parsed) ? '' : parsed);
                      }
                    }}
                  />
                </div>

                {/* Start Time */}
                <div className="space-y-1">
                  <label htmlFor="quote-start-time" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                    Preferred Start Time
                  </label>
                  <select
                    id="quote-start-time"
                    className="w-full text-xs font-semibold bg-cream-light text-white border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:border-terracotta transition-all"
                    value={eventStartTime}
                    onChange={(e) => setEventStartTime(e.target.value)}
                  >
                    {[
                      { time: '11:00', label: '11:00 AM' },
                      { time: '12:00', label: '12:00 PM' },
                      { time: '13:00', label: '1:00 PM' },
                      { time: '14:00', label: '2:00 PM' },
                      { time: '15:00', label: '3:00 PM' },
                      { time: '16:00', label: '4:00 PM' },
                      { time: '17:00', label: '5:00 PM' },
                      { time: '18:00', label: '6:00 PM' },
                      { time: '19:00', label: '7:00 PM' },
                      { time: '20:00', label: '8:00 PM' }
                    ].map((t) => (
                      <option key={t.time} value={t.time} className="bg-cream text-white">
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* End Time */}
                <div className="space-y-1">
                  <label htmlFor="quote-end-time" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                    Estimated End Time
                  </label>
                  <select
                    id="quote-end-time"
                    className="w-full text-xs font-semibold bg-cream-light text-white border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:border-terracotta transition-all"
                    value={eventEndTime}
                    onChange={(e) => setEventEndTime(e.target.value)}
                  >
                    <option value="13:00" className="bg-cream text-white">1:00 PM</option>
                    <option value="14:00" className="bg-cream text-white">2:00 PM</option>
                    <option value="15:00" className="bg-cream text-white">3:00 PM</option>
                    <option value="16:00" className="bg-cream text-white">4:00 PM</option>
                    <option value="17:00" className="bg-cream text-white">5:00 PM</option>
                    <option value="18:00" className="bg-cream text-white">6:00 PM</option>
                    <option value="19:00" className="bg-cream text-white">7:00 PM</option>
                    <option value="20:00" className="bg-cream text-white">8:00 PM</option>
                    <option value="21:00" className="bg-cream text-white">9:00 PM</option>
                    <option value="22:00" className="bg-cream text-white">10:00 PM</option>
                    <option value="23:00" className="bg-cream text-white">11:00 PM</option>
                  </select>
                </div>

                {/* Service Setting - Live Chef Exclusive */}
                <div className="sm:col-span-2 space-y-1.5">
                  <span className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">Catering Service Format</span>
                  <div className="bg-sand border border-gold/50 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" aria-hidden="true">
                        {brand === 'mexican' ? '👨‍🍳' : '🔥'}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="text-xs font-black text-white">
                            {brand === 'mexican' ? 'Live On-Site Comal Chef & Service' : 'Live On-Site Teppanyaki Chef Show'}
                          </h5>
                          <span className="text-[10px] uppercase font-mono font-bold bg-gold/20 text-gold px-2 py-0.5 rounded border border-gold/40">
                            Included In Every Booking
                          </span>
                        </div>
                        <p className="text-xs text-charcoal-light mt-0.5">
                          {brand === 'mexican' 
                            ? 'Live chef pressing fresh heirloom corn tortillas on the comal, live grilling, buffet serving tables, chafing warmers, plates, napkins & utensils.' 
                            : 'Live interactive teppanyaki chef show, high-heat mobile griddle, fire tricks, plates, utensils & complete setup.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Event Location */}
                <div className="sm:col-span-2 space-y-1">
                  <label htmlFor="quote-event-address" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                    Event Address / Venue Location <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-event-address"
                    type="text"
                    required
                    aria-required="true"
                    className={`w-full text-xs font-semibold bg-cream-light text-white placeholder-charcoal-light/60 border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 transition-all ${
                      brand === 'mexican' ? 'focus-visible:border-terracotta focus-visible:ring-terracotta' : 'focus-visible:border-red-500 focus-visible:ring-red-500'
                    }`}
                    placeholder="e.g. 1102 S Bradley Rd, Santa Maria, CA"
                    value={eventAddress}
                    onChange={(e) => setEventAddress(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* SECTION 3: MENU STYLE */}
            <div className="space-y-4">
              <h4 className={`font-display text-sm font-bold border-b border-sand-dark/40 pb-1 uppercase tracking-wide ${brand === 'mexican' ? 'text-terracotta' : 'text-red-400'}`}>
                {brand === 'mexican' ? '3. Select Base Catering Package' : '3. Select Teppanyaki Package'}
              </h4>
              {brand === 'mexican' ? (
                <div role="radiogroup" aria-label="Base catering package" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={baseStyle === 'tacos-only'}
                    onClick={() => setBaseStyle('tacos-only')}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                      baseStyle === 'tacos-only'
                        ? 'bg-sand border-terracotta text-white shadow-md'
                        : 'bg-cream-light border-sand-dark/60 text-charcoal-light hover:bg-sand/40'
                    }`}
                  >
                    <div>
                      <h5 className={`font-brand font-bold text-xs sm:text-sm ${baseStyle === 'tacos-only' ? 'text-white' : 'text-charcoal'}`}>
                        🌮 Standard Tacos Only
                      </h5>
                      <p className="text-xs text-charcoal-light mt-1">
                        Fresh comal-pressed corn tortillas, choice of up to 4 meats, full 4-salsa bar, cilantro, onions, grilled chiles & limes.
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={baseStyle === 'tacos-rice-beans-aguas'}
                    onClick={() => setBaseStyle('tacos-rice-beans-aguas')}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                      baseStyle === 'tacos-rice-beans-aguas'
                        ? 'bg-sand border-terracotta text-white shadow-md'
                        : 'bg-cream-light border-sand-dark/60 text-charcoal-light hover:bg-sand/40'
                    }`}
                  >
                    <div>
                      <h5 className={`font-brand font-bold text-xs sm:text-sm ${baseStyle === 'tacos-rice-beans-aguas' ? 'text-white' : 'text-charcoal'}`}>
                        ✨ Complete Buffet Feast
                      </h5>
                      <p className="text-xs text-charcoal-light mt-1">
                        Everything in Tacos Only PLUS Spanish rice, slow-cooked pinto beans with epazote, and choice of 3 handcrafted Aguas Frescas.
                      </p>
                    </div>
                  </button>
                </div>
              ) : (
                <div role="radiogroup" aria-label="Teppanyaki package" className="grid grid-cols-1 gap-3">
                  {[
                    {
                      id: 'option1',
                      title: 'Option 1: Classic Trio',
                      items: 'USDA Choice New York Strip Steak, Free-Range Chicken Breast, Jumbo Pacific Shrimp'
                    },
                    {
                      id: 'option2',
                      title: 'Option 2: Deluxe Surf & Turf',
                      items: 'New York Strip Steak, Chicken Breast, Jumbo Pacific Shrimp & Tender Golden Sea Scallops'
                    },
                    {
                      id: 'option3',
                      title: 'Option 3: Imperial Luxury Feast',
                      items: 'New York Strip Steak, Chicken, Jumbo Shrimp, Sea Scallops & Cold-Water Lobster Tail'
                    }
                  ].map((opt) => (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={hibachiPackage === opt.id}
                      key={opt.id}
                      onClick={() => setHibachiPackage(opt.id as any)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                        hibachiPackage === opt.id
                          ? 'bg-red-950/50 border-red-500 text-white shadow-md'
                          : 'bg-cream-light border-sand-dark/60 text-charcoal-light hover:bg-sand/40'
                      }`}
                    >
                      <div>
                        <h5 className={`font-brand font-bold text-xs sm:text-sm ${hibachiPackage === opt.id ? 'text-white' : 'text-charcoal'}`}>
                          {opt.title}
                        </h5>
                        <p className="text-xs text-charcoal-light mt-0.5">
                          {opt.items}
                        </p>
                      </div>
                      <span className="text-xs font-mono font-bold bg-sand px-2.5 py-1 rounded text-gold shrink-0 self-start sm:self-auto border border-sand-dark">
                        Includes Rice, Veggies, Salad & Soup
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* SECTION 4: MEATS SELECTIONS (For Mexican Catering) */}
            {brand === 'mexican' && (
              <div className="space-y-4">
                <div className="border-b border-sand-dark/40 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wide text-terracotta">
                    4. Select up to 4 Meats of Your Choice
                  </h4>
                  <span className="font-mono text-xs font-bold uppercase text-gold">
                    {selectedMeats.length} / 4 Meats Selected
                  </span>
                </div>
                <p className="text-xs text-charcoal-light italic">
                  Choose any combination of up to 4 slow-cooked, seasoned meats for your custom taco bar.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {MEAT_OPTIONS.map((meat) => {
                    const isChecked = selectedMeats.includes(meat.id);
                    return (
                      <label
                        htmlFor={`meat-check-${meat.id}`}
                        key={meat.id}
                        className={`p-3.5 rounded-xl border cursor-pointer select-none transition-all flex items-start gap-3 ${
                          isChecked 
                            ? 'bg-sand border-cactus text-white shadow' 
                            : 'bg-cream-light border-sand-dark/60 text-charcoal-light hover:bg-sand/35'
                        }`}
                      >
                        <input
                          id={`meat-check-${meat.id}`}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleMeatToggle(meat.id)}
                          className="shrink-0 mt-0.5 cursor-pointer accent-cactus focus-visible:ring-2 focus-visible:ring-cactus"
                        />
                        <div className="flex-1">
                          <span className={`block text-xs font-bold transition-colors ${isChecked ? 'text-white' : 'text-charcoal'}`}>
                            {meat.name}
                          </span>
                          <span className="block text-xs text-charcoal-light mt-0.5 leading-snug">
                            {meat.description}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SECTION 5: AGUAS FRESCAS (When Complete Feast is chosen) */}
            {brand === 'mexican' && baseStyle === 'tacos-rice-beans-aguas' && (
              <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
                <div className="border-b border-sand-dark/40 pb-1 flex justify-between items-center">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wide text-terracotta">
                    5. Choose up to 3 Fresh Aguas Frescas
                  </h4>
                  <span className="font-mono text-xs font-bold uppercase text-cactus-light">
                    {selectedAguas.length} / 3 Flavors Selected
                  </span>
                </div>
                <p className="text-xs text-charcoal-light italic">
                  Endless traditional ladles. Clear cups, lids, straws, and ice are included with your drink setup!
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {AGUAS_OPTIONS.map((agua) => {
                    const isChecked = selectedAguas.includes(agua.id);
                    return (
                      <button
                        type="button"
                        key={agua.id}
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => handleAguaToggle(agua.id)}
                        className={`p-3 rounded-xl border text-center cursor-pointer select-none transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cactus ${
                          isChecked 
                            ? 'bg-cactus text-white border-cactus shadow-sm font-bold' 
                            : 'bg-cream-light border-sand-dark/60 text-charcoal-light hover:bg-sand/35'
                        }`}
                      >
                        <span className="block text-xs">{agua.name}</span>
                        <span className="block text-[10px] opacity-85 italic mt-0.5">{agua.spanishName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SECTION 6: NOTES */}
            <div className="space-y-1.5">
              <label htmlFor="quote-special-requests" className="block text-xs font-bold text-charcoal-light uppercase tracking-wider">
                Custom Requests, Dietary Preferences or Venue Notes
              </label>
              <textarea
                id="quote-special-requests"
                rows={3}
                className={`w-full text-xs font-semibold bg-cream-light text-white placeholder-charcoal-light/60 border border-sand-dark rounded-xl p-3 focus-visible:outline-none focus-visible:ring-2 transition-all ${
                  brand === 'mexican' ? 'focus-visible:border-terracotta focus-visible:ring-terracotta' : 'focus-visible:border-red-500 focus-visible:ring-red-500'
                }`}
                placeholder={brand === 'mexican' 
                  ? 'Let us know if you need vegetarian/vegan options, specific salsa preferences, gluten notes, or venue access details...'
                  : 'Let us know about sauce preferences, dietary allergies, vegetarian tofu substitutes, or backyard setup details...'}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
              />
              <p className="text-xs text-charcoal-light italic flex items-center gap-1.5 pt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>We customize every menu to your exact event style and guest preferences.</span>
              </p>
            </div>

            {/* Consent checkbox */}
            <div className="pt-2">
              <label htmlFor="quote-terms-accepted" className="flex gap-2.5 items-start text-xs text-charcoal cursor-pointer select-none">
                <input
                  id="quote-terms-accepted"
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className={`mt-0.5 rounded border-sand-dark cursor-pointer focus-visible:ring-2 ${brand === 'mexican' ? 'accent-chili focus-visible:ring-chili' : 'accent-red-500 focus-visible:ring-red-500'}`}
                  required
                  aria-required="true"
                />
                <span className="font-semibold leading-relaxed text-charcoal-light">
                  I agree to submit this booking inquiry and understand that our coordinator will review date availability and provide a complete personalized quote within 24–48 hours. <span className="text-red-400" aria-hidden="true">*</span>
                </span>
              </label>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                disabled={!termsAccepted || (brand === 'mexican' && selectedMeats.length === 0) || isSubmitting}
                className={`w-full font-brand font-bold text-sm tracking-widest text-white uppercase py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                  termsAccepted && (brand !== 'mexican' || selectedMeats.length > 0) && !isSubmitting
                    ? (brand === 'mexican'
                      ? 'bg-gradient-to-r from-terracotta to-chili hover:from-chili hover:to-chili-dark cursor-pointer'
                      : 'bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 cursor-pointer')
                    : 'bg-sand text-charcoal-light/40 cursor-not-allowed opacity-50'
                }`}
              >
                <span>{isSubmitting ? 'Sending Request...' : (brand === 'mexican' ? 'Submit Custom Catering Quote Request' : 'Submit Private Hibachi Quote Request')}</span>
                <ArrowRight className="w-4 h-4 text-white" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* Right Column: Quote & Selection Overview */}
          <div className="lg:col-span-4 space-y-6 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto custom-scrollbar lg:sticky lg:top-28 pr-1">
            <div className="bg-sand border border-sand-dark/45 rounded-3xl p-6 shadow-xl space-y-5">
              <div className="text-center pb-3 border-b border-sand-dark/50">
                <span className={`text-[10px] uppercase font-mono font-bold text-white px-3 py-1 rounded-full ${brand === 'mexican' ? 'bg-terracotta' : 'bg-red-600'}`}>
                  Custom Event Proposal
                </span>
                <h4 className="font-display font-black text-xl text-charcoal mt-2.5 leading-tight">
                  {brand === 'mexican' ? 'Oaxacan Feast Selection' : 'Teppanyaki Show Selection'}
                </h4>
                <p className="text-[11px] text-charcoal-light/80 italic mt-1">
                  Summary for {guestCount} estimated guests
                </p>
              </div>

              <div className="space-y-3.5 text-xs text-charcoal text-left">
                {/* Package Style */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-charcoal-light font-bold block">
                    Selected Package:
                  </span>
                  <p className="font-semibold text-white">
                    {getBaseStyleLabel()}
                  </p>
                </div>

                {/* Protein / Meat choices */}
                <div className="border-t border-sand-dark/30 pt-2 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-charcoal-light font-bold block">
                    {brand === 'mexican' ? `Selected Meats (${selectedMeats.length})` : 'Entrée Proteins'}:
                  </span>
                  {brand === 'mexican' ? (
                    <div className="space-y-1">
                      {selectedMeats.map(mId => {
                        const meat = MEAT_OPTIONS.find(m => m.id === mId);
                        if (!meat) return null;
                        return (
                          <div key={mId} className="text-[11px] text-charcoal-light flex items-center gap-1.5">
                            <span className="text-terracotta font-bold">•</span>
                            <span>{meat.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-[11px] text-white">
                      {hibachiPackage === 'option1' ? 'New York Steak, Chicken, Shrimp' :
                       hibachiPackage === 'option2' ? 'New York Steak, Chicken, Shrimp, Scallops' :
                       'New York Steak, Chicken, Shrimp, Scallops, Lobster'}
                    </p>
                  )}
                </div>

                {/* Drinks */}
                {brand === 'mexican' && baseStyle === 'tacos-rice-beans-aguas' && selectedAguas.length > 0 && (
                  <div className="border-t border-sand-dark/30 pt-2 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-charcoal-light font-bold block">
                      Aguas Frescas ({selectedAguas.length}):
                    </span>
                    <div className="space-y-0.5">
                      {selectedAguas.map(aId => {
                        const agua = AGUAS_OPTIONS.find(a => a.id === aId);
                        return (
                          <div key={aId} className="text-[11px] text-cactus-light font-medium flex items-center gap-1.5">
                            <span>🥤</span>
                            <span>{agua?.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Service Style */}
                <div className="border-t border-sand-dark/30 pt-2 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-charcoal-light font-bold block">
                    Live Service Experience:
                  </span>
                  <p className="text-[11px] text-gold font-bold flex items-center gap-1.5">
                    <span>👨‍🍳</span>
                    <span>{brand === 'mexican' ? 'Live On-Site Comal Chef & Full Setup' : 'Live On-Site Teppanyaki Chef Show'}</span>
                  </p>
                </div>

                {/* Included Amenities */}
                <div className="border-t border-sand-dark/40 pt-2.5 space-y-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-cactus-light font-bold block">
                    Included with Every Event:
                  </span>
                  <div className="text-[10px] text-charcoal-light space-y-1 leading-snug">
                    <p>✓ Heavy-duty dinnerware, napkins & utensils</p>
                    <p>✓ Full salsa & fresh condiments bar</p>
                    <p>✓ Professional chafing dishes & warming stations</p>
                    <p>✓ Convenient to-go packaging for leftovers</p>
                  </div>
                </div>
              </div>

              {/* No Deposit Required Notice */}
              <div className="bg-cream p-3.5 rounded-xl border border-sand-dark/25 text-[11px] text-charcoal-light leading-relaxed flex items-start gap-2">
                <HeartHandshake className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">No payment required today!</strong>
                  <p className="mt-0.5">We will review your date and selections, then contact you with your personalized quote.</p>
                </div>
              </div>

              <div className="bg-cream border border-sand-dark/30 rounded-xl p-4 text-left space-y-1 text-[11px] text-charcoal-light">
                <h5 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-cactus-light" />
                  Our Commitment
                </h5>
                <p className="leading-relaxed">
                  We cater events of all sizes across the Central Coast. From intimate family gatherings to 500+ guest galas, we deliver authentic flavor and heartfelt hospitality.
                </p>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
