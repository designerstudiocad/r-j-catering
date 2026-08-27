import React, { useState, useEffect } from 'react';
import { SavedInquiry, InquiryForm } from '../types';
import { BUSINESS_INFO } from '../data';
import { TextileDivider } from './DecorativeBorder';
import { Phone, Instagram, Send, CheckCircle2, Calculator, Users, Calendar, HelpCircle, Trash2, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { addBooking } from '../firebase';

export default function ContactForm() {
  const [formData, setFormData] = useState<InquiryForm>({
    name: '',
    phone: '',
    email: '',
    eventType: 'Boda / Wedding',
    guestCount: 50,
    eventDate: '',
    message: '',
  });

  const [inquiries, setInquiries] = useState<SavedInquiry[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [priceEstimate, setPriceEstimate] = useState<number>(0);

  // Load inquiries from localStorage on mount and check for pre-selected event type
  useEffect(() => {
    const saved = localStorage.getItem('rj_catering_inquiries');
    if (saved) {
      try {
        setInquiries(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse inquiries', err);
      }
    }

    const preselected = localStorage.getItem('rj_selected_event_type');
    if (preselected) {
      setFormData((prev) => ({
        ...prev,
        eventType: preselected,
      }));
      localStorage.removeItem('rj_selected_event_type');
    }
  }, []);

  // Live price estimator math
  useEffect(() => {
    let perGuestRate = 25; // default base rate (Taco bar level)
    const type = formData.eventType.toLowerCase();
    
    if (type.includes('boda') || type.includes('wedding')) {
      perGuestRate = 35; // premium plating, staffing, setup
    } else if (type.includes('quince') || type.includes('sweet')) {
      perGuestRate = 30; // large buffet, visual stands
    } else if (type.includes('corporat') || type.includes('empresa')) {
      perGuestRate = 28; // strict schedule, warming trays
    } else if (type.includes('cumple') || type.includes('fiesta') || type.includes('birthday')) {
      perGuestRate = 24; // backyard live comal station
    } else if (type.includes('festival')) {
      perGuestRate = 26;
    }

    const estimate = formData.guestCount * perGuestRate;
    setPriceEstimate(estimate);
  }, [formData.eventType, formData.guestCount]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guestCount' ? parseInt(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill out your Name and Phone to submit. (Por favor complete su Nombre y Teléfono para enviar.)');
      return;
    }

    const newInquiry: SavedInquiry = {
      ...formData,
      id: `inq-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'pending',
    };

    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('rj_catering_inquiries', JSON.stringify(updated));
    
    // Also sync to Firestore for Owner Console
    try {
      addBooking({
        customerName: formData.name,
        phone: formData.phone,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        date: formData.eventDate || 'Date TBD',
        eventDate: formData.eventDate || 'Date TBD',
        time: '17:00',
        guestCount: formData.guestCount || 50,
        eventType: formData.eventType,
        category: 'mexican',
        brand: 'mexican',
        notes: formData.message,
        specialRequests: formData.message,
        depositStatus: 'pending',
        status: 'pending',
        addedBy: 'Website Quick Contact Form',
        submittedAt: new Date().toLocaleString('en-US')
      });

      if (formData.email) {
        fetch('/api/send-confirmation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bookingId: newInquiry.id,
            customerName: formData.name,
            customerEmail: formData.email,
            customerPhone: formData.phone,
            eventDate: formData.eventDate || 'TBD',
            eventStartTime: '17:00',
            eventEndTime: '20:00',
            eventAddress: 'Central Coast / Santa Maria, CA',
            guestCount: formData.guestCount || 50,
            eventType: formData.eventType,
            brand: 'mexican',
            notes: formData.message,
          })
        }).catch(err => console.warn('Could not dispatch confirmation email:', err));
      }
    } catch (err) {
      console.warn('Could not sync inquiry to Firestore:', err);
    }
    
    setIsSubmitted(true);
    
    // Auto reset submission alert after 6 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      // reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        eventType: 'Boda / Wedding',
        guestCount: 50,
        eventDate: '',
        message: '',
      });
    }, 6000);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(item => item.id !== id);
    setInquiries(updated);
    localStorage.setItem('rj_catering_inquiries', JSON.stringify(updated));
  };

  return (
    <section id="booking" className="relative py-20 bg-cream-light overflow-hidden">
      {/* Structural background nodes */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-cream to-transparent pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-terracotta/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading Titles */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-terracotta-dark font-semibold animate-pulse">
            Reservation Hub • Inscripción o Cotización
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal mt-2 mb-2 leading-tight">
            Quote Your Event Instantly
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/60 max-w-xl mx-auto italic">
            (Presupuesta tu Evento de Inmediato)
          </p>
          <p className="font-sans text-sm sm:text-base text-charcoal-light max-w-xl mx-auto mt-4">
            Fill out your details to view an instant culinary cost estimate. We'll follow up personally to perfect every flavor.
          </p>
          <TextileDivider />
        </div>

        {/* Form layout grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Main Booking Form & Live Pricing Indicator */}
          <div className="lg:col-span-7">
            <div className="bg-cream rounded-3xl border border-sand-dark/55 p-6 sm:p-10 shadow-lg relative overflow-hidden text-left">
              
              {/* Background lace grid */}
              <div className="absolute inset-0 bg-grid-lace opacity-20 pointer-events-none" />

              {/* Header inside Form Card */}
              <div className="relative z-10 flex items-center gap-3 mb-8 border-b border-sand-dark/30 pb-5">
                <div className="w-10 h-10 rounded-xl bg-terracotta-light/20 flex items-center justify-center text-terracotta">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-charcoal leading-none">
                    Dynamic Quote Form
                  </h3>
                  <span className="font-sans text-xs text-charcoal/60 italic leading-none mt-1 block">
                    (Formulario Dinámico de Cotización)
                  </span>
                  <span className="font-sans text-xs text-cactus-dark font-semibold mt-2 block">
                    Real-time automatic calculator • No obligation
                  </span>
                  <span className="font-sans text-[10px] text-charcoal/55 italic leading-none block mt-0.5">
                    (Calculador automático en tiempo real • Sin compromiso)
                  </span>
                </div>
              </div>

              {/* Real form submit action */}
              <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                
                {/* 2-Column fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="font-mono text-xs font-bold text-charcoal uppercase block">
                      Full Name <span className="text-chili" aria-hidden="true">*</span>
                      <span className="text-[10px] text-charcoal-light italic block font-sans lowercase leading-none mt-0.5">(Nombre Completo)</span>
                    </label>
                    <input
                      type="text"
                      id="name-input"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Robert Juarez"
                      className="w-full bg-cream-light border border-sand-dark/60 rounded-xl px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta font-sans text-white placeholder-charcoal-light/60"
                      required
                      aria-required="true"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone-input" className="font-mono text-xs font-bold text-charcoal uppercase block">
                      Mobile Phone <span className="text-chili" aria-hidden="true">*</span>
                      <span className="text-[10px] text-charcoal-light italic block font-sans lowercase leading-none mt-0.5">(Teléfono Móvil)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone-input"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., (805) 123-4567"
                      className="w-full bg-cream-light border border-sand-dark/60 rounded-xl px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta font-sans text-white placeholder-charcoal-light/60"
                      required
                      aria-required="true"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Email field (Optional) */}
                  <div className="space-y-1.5">
                    <label htmlFor="email-input" className="font-mono text-xs font-bold text-charcoal uppercase block">
                      Email Address (Optional)
                      <span className="text-[10px] text-charcoal-light italic block font-sans lowercase leading-none mt-0.5">(Correo Electrónico - Opcional)</span>
                    </label>
                    <input
                      type="email"
                      id="email-input"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., my.contact@gmail.com"
                      className="w-full bg-cream-light border border-sand-dark/60 rounded-xl px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta font-sans text-white placeholder-charcoal-light/60"
                    />
                  </div>

                  {/* Event Date field */}
                  <div className="space-y-1.5">
                    <label htmlFor="date-input" className="font-mono text-xs font-bold text-charcoal uppercase block">
                      Event Date
                      <span className="text-[10px] text-charcoal-light italic block font-sans lowercase leading-none mt-0.5">(Fecha del Evento)</span>
                    </label>
                    <input
                      type="date"
                      id="date-input"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full bg-cream-light border border-sand-dark/60 rounded-xl px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta font-sans text-white"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Event Type Select list */}
                  <div className="space-y-1.5">
                    <label htmlFor="event-type-select" className="font-mono text-xs font-bold text-charcoal uppercase block">
                      Type of Celebration
                      <span className="text-[10px] text-charcoal-light italic block font-sans lowercase leading-none mt-0.5">(Tipo de Celebración)</span>
                    </label>
                    <select
                      id="event-type-select"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full bg-cream-light border border-sand-dark/60 rounded-xl px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta font-sans text-white"
                    >
                      <option value="Boda / Wedding" className="bg-cream text-white">Elegant Wedding ($35/person) / Boda</option>
                      <option value="Quinceañera" className="bg-cream text-white">Quinceañera Celebration ($30/person)</option>
                      <option value="Fiesta de Cumpleaños" className="bg-cream text-white">Classic Taco Bar / Birthday ($24/person)</option>
                      <option value="Corporativo / Empresa" className="bg-cream text-white">Corporate / Business Event ($28/person)</option>
                      <option value="Celebración Pública" className="bg-cream text-white">Public Festival / Gathering ($26/person)</option>
                    </select>
                  </div>

                  {/* Guest count field with slider side-by-side */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label htmlFor="guest-input" className="font-mono text-xs font-bold text-charcoal uppercase block">
                        Number of Guests
                        <span className="text-[10px] text-charcoal-light italic block font-sans lowercase leading-none mt-0.5">(Número de Invitados)</span>
                      </label>
                      <span className="font-sans text-xs font-bold text-terracotta bg-terracotta-light/10 px-2 py-0.5 rounded-lg border border-terracotta-light/25">
                        {formData.guestCount} guests
                      </span>
                    </div>
                    
                    <div className="flex gap-3 items-center pt-1.5">
                      <input
                        type="range"
                        id="guest-slider"
                        name="guestCount"
                        min="20"
                        max="500"
                        step="5"
                        aria-label="Number of Guests slider"
                        value={formData.guestCount}
                        onChange={handleChange}
                        className="flex-grow accent-terracotta cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                      />
                      <input
                        type="number"
                        id="guest-input"
                        name="guestCount"
                        min="1"
                        max="1000"
                        placeholder="50"
                        aria-label="Number of Guests exact count"
                        value={formData.guestCount === 0 ? '' : formData.guestCount}
                        onChange={handleChange}
                        className="w-16 bg-cream-light border border-sand-dark/60 rounded-lg text-center py-1 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta text-white"
                      />
                    </div>
                  </div>

                </div>

                {/* Message Details */}
                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="font-mono text-xs font-bold text-charcoal uppercase block">
                    Dishes of Interest / Service Details
                    <span className="text-[10px] text-charcoal-light italic block font-sans lowercase leading-none mt-0.5">(Platillos de interés / Detalles del Servicio)</span>
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="E.g., let us know if you'd like a live heirloom comal tortilla station, sweet premium horchata, or our signature black mole..."
                    className="w-full bg-cream-light border border-sand-dark/60 rounded-xl px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta font-sans text-white placeholder-charcoal-light/60 resize-none"
                  />
                </div>

                {/* LIVE COST ESTIMATOR PANEL */}
                <div className="bg-sand/70 rounded-2xl p-5 border border-sand-dark/50 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                  <div className="text-left w-full sm:w-auto">
                    <span className="font-mono text-xs text-cactus-light font-bold uppercase tracking-widest leading-none block">
                      Estimated Base Budget:
                    </span>
                    <span className="font-sans text-[10px] italic text-charcoal-light leading-none block mb-1">
                      (Presupuesto Base Estimado)
                    </span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="font-mono text-2xl font-black text-white">
                        ${priceEstimate.toLocaleString()}
                      </span>
                      <span className="font-sans text-xs text-charcoal-light font-medium">
                        USD *
                      </span>
                    </div>
                    <p className="font-sans text-xs text-charcoal-light leading-tight mt-1.5">
                      * Includes basic live taco station, core meats & salsas. Travel mileage fees & municipal taxes not factored.
                    </p>
                    <p className="font-sans text-[10px] text-charcoal-light/75 italic leading-none">
                      (* Incluye estación básica de tacos, carnes e insumos primarios. Impuestos y tarifas de traslado no aplicadas.)
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto flex flex-col items-center justify-center bg-cactus hover:bg-cactus-dark text-white font-bold px-6 py-3.5 rounded-xl cursor-pointer transition-all duration-300 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    id="submit-inquiry-btn"
                    aria-label="Submit Quote Request - Send details"
                  >
                    <div className="flex items-center gap-2">
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="text-sm">Submit Quote Request</span>
                    </div>
                    <span className="text-xs opacity-90 font-normal leading-none mt-0.5">(Enviar Cotización)</span>
                  </button>
                </div>

              </form>

              {/* SUCCESS TOAST MESSAGE */}
              {isSubmitted && (
                <div className="absolute inset-x-4 bottom-4 bg-cactus text-cream border border-cactus-light p-4 rounded-xl shadow-xl flex items-start gap-3 animate-[slideUp_0.3s_ease-out] z-30">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="font-display font-bold text-sm">
                      Quote generated successfully!
                    </p>
                    <p className="font-display font-bold text-xs opacity-90 leading-none">
                      (¡Cotización generada correctamente!)
                    </p>
                    <p className="font-sans text-xs text-cream/90 mt-1.5">
                      Your estimate of <strong>${priceEstimate.toLocaleString()} USD</strong> has been securely logged. We will contact you in the next <strong>24–48 hours</strong>!
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* RIGHT COLUMN: Contact cards, Direct Instagram, Local estimates logs */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Elegant Business Calling Card */}
            <div className="bg-cactus text-cream rounded-3xl p-8 border border-cactus-light/20 shadow-lg text-left relative overflow-hidden">
              <div className="absolute bottom-[-100px] right-[-100px] w-64 h-64 bg-cactus-light/20 rounded-full" />
              
              <span className="font-mono text-[10px] uppercase text-gold tracking-widest font-bold block">
                Direct & Immediate Inquiries
              </span>
              <span className="font-sans text-[8px] text-cream/60 italic leading-none block mt-0.5">
                (Atención Directa e Inmediata)
              </span>
              
              <h3 className="font-display font-black text-2xl text-cream mt-3 mb-1 leading-tight">
                Call us to lock in your date
              </h3>
              <p className="font-sans text-xs text-cream/70 italic block mb-6">
                (Llámanos para asegurar tu fecha)
              </p>

              <div className="space-y-6 relative z-10">
                {/* Phone detail */}
                <motion.a
                  href={`tel:${BUSINESS_INFO.phoneFormatted}`}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  aria-label={`Call direct line at ${BUSINESS_INFO.phone}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center text-gold shadow-sm">
                    <Phone className="w-5 h-5 animate-pulse" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-cream font-bold leading-none block">
                      Direct Line / WhatsApp
                    </span>
                    <span className="font-sans text-[10px] text-cream/70 italic leading-none block mb-1">
                      (Llamada de Oficina / WhatsApp)
                    </span>
                    <p className="font-display font-medium text-lg text-white">
                      {BUSINESS_INFO.phone}
                    </p>
                  </div>
                </motion.a>

                {/* Instagram details */}
                <motion.a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  aria-label={`Visit our Instagram page ${BUSINESS_INFO.instagramHandle}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-terracotta-light/20 flex items-center justify-center text-terracotta-light shadow-sm">
                    <Instagram className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-cream font-bold leading-none block">
                      Official Instagram
                    </span>
                    <span className="font-sans text-[10px] text-cream/70 italic leading-none block mb-1">
                      (Instagram Oficial)
                    </span>
                    <p className="font-display font-medium text-lg text-white">
                      {BUSINESS_INFO.instagramHandle}
                    </p>
                  </div>
                </motion.a>
              </div>

              {/* Secure statement */}
              <div className="mt-8 pt-6 border-t border-cream/20 flex gap-2 items-center text-cream/60 text-[10px]">
                <span className="font-sans">📍</span>
                <span className="font-sans leading-tight">
                  Originally from Oaxaca, Mexico. Proudly catering weddings & banquets in Santa Maria, Nipomo, Orcutt, and around.
                  <span className="block text-[9px] opacity-75 mt-0.5 italic text-cream/50 leading-none">
                    (Originarios de Oaxaca. Atendemos con orgullo Santa María, Nipomo, Orcutt y alrededores.)
                  </span>
                </span>
              </div>
            </div>

            {/* CUSTOMER PORTAL / LOCAL STORAGE LOGS */}
            <div className="bg-cream rounded-3xl border border-sand-dark/55 p-6 shadow-md text-left">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-sand-dark/30">
                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <h4 className="font-mono text-xs font-bold text-charcoal uppercase leading-tight">
                      Your Saved Quotes ({inquiries.length})
                    </h4>
                  </div>
                  <span className="font-sans text-[10px] text-charcoal/50 italic leading-none mt-0.5">
                    (Tus Cotizaciones Guardadas)
                  </span>
                </div>
                {inquiries.length > 0 && (
                  <button
                    onClick={() => {
                      if (confirm('Clear test quote history? (¿Desea borrar el historial de cotizaciones de prueba?)')) {
                        setInquiries([]);
                        localStorage.removeItem('rj_catering_inquiries');
                      }
                    }}
                    className="text-charcoal-light hover:text-chili transition-colors p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chili"
                    title="Clear All / Borrar"
                    aria-label="Clear all saved quote history"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {inquiries.length === 0 ? (
                <div className="py-6 text-center text-charcoal/50 text-xs font-sans space-y-2">
                  <p>You haven't submitted any inquiries yet.</p>
                  <p className="text-[10px] text-charcoal/40 italic">
                    (Aún no has enviado ninguna solicitud.)
                  </p>
                  <p className="text-[10px] text-charcoal/45 italic leading-tight pt-2 border-t border-sand-dark/10">
                    Use the form on the left to estimate pricing and it will save securely here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {inquiries.map((item) => {
                    // Quick calculate based on rate
                    const rate = item.eventType.toLowerCase().includes('boda') || item.eventType.toLowerCase().includes('wedding') ? 35 : item.eventType.includes('Quince') ? 30 : item.eventType.includes('Fiesta') ? 24 : 28;
                    const pricing = item.guestCount * rate;

                    return (
                      <div 
                        key={item.id}
                        className="bg-cream-light rounded-xl p-3.5 border border-sand-dark/45 space-y-2 text-xs relative group"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-display font-bold text-charcoal text-sm leading-tight">
                              {item.name}
                            </p>
                            <span className="font-mono text-[9px] text-terracotta uppercase font-bold">
                              {item.eventType}
                            </span>
                          </div>
                          <button
                            onClick={() => handleDeleteInquiry(item.id)}
                            className="text-charcoal-light hover:text-chili absolute top-3.5 right-3 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chili"
                            title="Delete Quote / Eliminar"
                            aria-label={`Delete quote for ${item.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-1 text-[11px] text-charcoal/70 border-t border-sand-dark/20 pt-2">
                          <div>
                            <strong>Guests / Invitados:</strong> {item.guestCount}
                          </div>
                          <div>
                            <strong>Date / Fecha:</strong> {item.eventDate || 'TBD'}
                          </div>
                          <div>
                            <strong>Est. Cost / Costo:</strong> <span className="font-mono font-bold text-charcoal">${pricing.toLocaleString()} USD</span>
                          </div>
                          <div>
                            <strong>Phone / Tel:</strong> {item.phone}
                          </div>
                        </div>

                        {item.message && (
                          <p className="text-[10px] text-charcoal-light bg-sand-dark/40 p-1.5 rounded border border-sand-dark/25 italic line-clamp-2">
                            "{item.message}"
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
