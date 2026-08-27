import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Check,
  X,
  Phone,
  Mail,
  MapPin,
  Users,
  DollarSign,
  Filter,
  ShieldCheck,
  Search,
  Copy,
  ExternalLink,
  RefreshCw,
  Sparkles,
  User,
  ListFilter,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { CustomCateringBooking, BlockedSlot } from '../types';
import {
  subscribeToBookings,
  subscribeToBlockedSlots,
  addBooking,
  updateBooking,
  deleteBooking,
  addBlockedSlot,
  deleteBlockedSlot
} from '../firebase';
import { format12h, TIME_OPTIONS } from './HostCalendar';

export default function StandaloneCalendarPortal() {
  const [bookings, setBookings] = useState<CustomCateringBooking[]>([]);
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([]);
  const [blockedDates, setBlockedDates] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  // Active view: 'month' | 'list'
  const [activeTab, setActiveTab] = useState<'month' | 'list'>('month');

  // Brand filter in host console: 'all' | 'mexican' | 'hibachi'
  const [brandFilter, setBrandFilter] = useState<'all' | 'mexican' | 'hibachi'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Calendar month/year navigation state
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());

  // Selected date for deep inspection
  const [selectedDateStr, setSelectedDateStr] = useState<string>(() => {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });

  // Time slot block form state (From Start Time to End Time)
  const [slotStartTimeInput, setSlotStartTimeInput] = useState<string>('14:00');
  const [slotEndTimeInput, setSlotEndTimeInput] = useState<string>('18:00');
  const [slotReasonInput, setSlotReasonInput] = useState<string>('Kitchen Prep / Private Event');

  // Add Manual Booking modal state
  const [showAddBookingModal, setShowAddBookingModal] = useState<boolean>(false);
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualStartTime, setManualStartTime] = useState('17:00');
  const [manualEndTime, setManualEndTime] = useState('20:00');
  const [manualGuestCount, setManualGuestCount] = useState<number>(35);
  const [manualBrand, setManualBrand] = useState<'mexican' | 'hibachi'>('mexican');
  const [manualEventType, setManualEventType] = useState('Birthday Fiesta');
  const [manualDepositStatus, setManualDepositStatus] = useState<'paid' | 'pending' | 'none'>('paid');
  const [manualAddedBy, setManualAddedBy] = useState('Owner');
  const [manualEstimate, setManualEstimate] = useState<number>(750);
  const [manualNotes, setManualNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Subscribe to real-time Firestore updates
  useEffect(() => {
    setIsLoading(true);
    const unsubBookings = subscribeToBookings(
      (data) => {
        setBookings(data as CustomCateringBooking[]);
        setIsLoading(false);
      },
      (err) => {
        console.error('Bookings subscription error:', err);
        setIsLoading(false);
      }
    );

    const unsubSlots = subscribeToBlockedSlots(
      (slots) => {
        setBlockedSlots(slots);
        const fullDays = slots.filter((s) => s.time === 'ALL_DAY').map((s) => s.date);
        setBlockedDates(fullDays);
      },
      (err) => {
        console.error('Blocked slots subscription error:', err);
      }
    );

    return () => {
      unsubBookings();
      unsubSlots();
    };
  }, []);

  const handleCopyLink = () => {
    const calendarUrl = `${window.location.origin}${window.location.pathname}#calendar`;
    navigator.clipboard.writeText(calendarUrl).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    });
  };

  // Calendar calculations
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToToday = () => {
    const now = new Date();
    setCurrentDate(new Date(now.getFullYear(), now.getMonth(), 1));
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    setSelectedDateStr(`${y}-${m}-${d}`);
  };

  // Generate 42 calendar grid cells
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const calendarDays: Array<{
    dateStr: string;
    dayNum: number;
    isCurrentMonth: boolean;
    isToday: boolean;
  }> = [];

  const todayStr = (() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  })();

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const prevDate = new Date(year, month - 1, day);
    const dateStr = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    calendarDays.push({ dateStr, dayNum: day, isCurrentMonth: false, isToday: dateStr === todayStr });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(d).padStart(2, '0');
    const dateStr = `${year}-${mStr}-${dStr}`;
    calendarDays.push({ dateStr, dayNum: d, isCurrentMonth: true, isToday: dateStr === todayStr });
  }

  const remainingCells = 42 - calendarDays.length;
  for (let n = 1; n <= remainingCells; n++) {
    const nextDate = new Date(year, month + 1, n);
    const dateStr = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
    calendarDays.push({ dateStr, dayNum: n, isCurrentMonth: false, isToday: dateStr === todayStr });
  }

  // Filter Bookings
  const filteredBookings = bookings.filter((b) => {
    if (brandFilter !== 'all') {
      const bCat = b.category || b.brand || 'mexican';
      if (brandFilter === 'mexican' && bCat !== 'mexican' && bCat !== 'oaxacan') return false;
      if (brandFilter === 'hibachi' && bCat !== 'hibachi') return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = (b.customerName || '').toLowerCase().includes(q);
      const matchPhone = (b.phone || b.customerPhone || '').toLowerCase().includes(q);
      const matchDate = (b.date || b.eventDate || '').includes(q);
      const matchEvent = (b.eventType || '').toLowerCase().includes(q);
      const matchAddedBy = (b.addedBy || '').toLowerCase().includes(q);
      if (!matchName && !matchPhone && !matchDate && !matchEvent && !matchAddedBy) return false;
    }
    return true;
  });

  // Action handlers
  const toggleFullDayBlock = async (dateStr: string) => {
    try {
      const existingSlot = blockedSlots.find((s) => s.date === dateStr && s.time === 'ALL_DAY');
      if (existingSlot && existingSlot.id) {
        await deleteBlockedSlot(existingSlot.id);
      } else if (blockedDates.includes(dateStr)) {
        const slot = blockedSlots.find((s) => s.date === dateStr);
        if (slot?.id) await deleteBlockedSlot(slot.id);
      } else {
        const newSlotId = `day_${dateStr.replace(/-/g, '')}`;
        await addBlockedSlot({
          id: newSlotId,
          date: dateStr,
          time: 'ALL_DAY',
          reason: 'Closed by Host'
        });
      }
    } catch (e) {
      console.error('Error toggling full day block:', e);
    }
  };

  const addTimeSlotBlock = async (dateStr: string, startTime: string, endTime: string, reason: string) => {
    if (!dateStr || !startTime || !endTime) return;
    if (startTime >= endTime) {
      alert('End Time must be after Start Time.');
      return;
    }
    const id = `slot_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const newSlot: BlockedSlot = {
      id,
      date: dateStr,
      time: startTime,
      endTime: endTime,
      reason: reason || 'Host Blocked Time Range',
      brand: brandFilter
    };
    try {
      await addBlockedSlot(newSlot);
    } catch (e) {
      console.error('Error adding blocked slot:', e);
    }
  };

  const removeTimeSlotBlock = async (targetSlot: BlockedSlot | string) => {
    try {
      if (typeof targetSlot === 'object' && targetSlot.id) {
        await deleteBlockedSlot(targetSlot.id);
      } else if (typeof targetSlot === 'string') {
        const match = blockedSlots.find((s) => s.id === targetSlot || (s.time === targetSlot && s.date === selectedDateStr));
        if (match?.id) await deleteBlockedSlot(match.id);
      }
    } catch (e) {
      console.error('Error deleting blocked slot:', e);
    }
  };

  const handleUpdateDepositStatus = async (id: string, newDepositStatus: 'paid' | 'pending' | 'none') => {
    try {
      await updateBooking(id, { depositStatus: newDepositStatus });
    } catch (e) {
      console.error('Error updating deposit status:', e);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: 'approved' | 'pending' | 'canceled') => {
    try {
      await updateBooking(id, { status: newStatus });
    } catch (e) {
      console.error('Error updating booking status:', e);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (confirm(`Delete reservation #${id}? This will sync across both devices immediately.`)) {
      try {
        await deleteBooking(id);
      } catch (e) {
        console.error('Error deleting booking:', e);
      }
    }
  };

  const handleCreateManualBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName || !manualPhone || !selectedDateStr) {
      alert('Please provide client name, phone, and date.');
      return;
    }

    setIsSubmitting(true);
    const categoryName = manualBrand === 'hibachi' ? 'hibachi' : 'oaxacan';
    const nowStr = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    try {
      await addBooking({
        date: selectedDateStr,
        eventDate: selectedDateStr,
        category: categoryName,
        brand: manualBrand,
        customerName: manualName,
        phone: manualPhone,
        customerPhone: manualPhone,
        customerEmail: manualEmail || 'host-logged@rjcatering.com',
        time: manualStartTime,
        eventStartTime: manualStartTime,
        eventEndTime: manualEndTime,
        eventType: manualEventType || 'Private Catering',
        guestCount: Number(manualGuestCount) || 30,
        depositStatus: manualDepositStatus,
        notes: manualNotes || '',
        addedBy: manualAddedBy || 'Owner',
        eventAddress: 'Direct Booking',
        baseStyle: manualBrand === 'mexican' ? 'tacos-rice-beans-aguas' : 'option1',
        selectedMeats: manualBrand === 'mexican' ? ['asada', 'pastor'] : [],
        selectedAguas: manualBrand === 'mexican' ? ['horchata'] : [],
        serviceType: 'live-chef',
        specialRequests: manualNotes ? `[Host Note]: ${manualNotes}` : 'Direct calendar entry',
        totalEstimate: Number(manualEstimate) || 750,
        status: 'approved',
        submittedAt: nowStr
      });

      setShowAddBookingModal(false);
      setManualName('');
      setManualPhone('');
      setManualEmail('');
      setManualNotes('');
    } catch (err) {
      console.error('Error adding booking to Firestore:', err);
      alert('Failed to save booking. Please check connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedDateBookings = filteredBookings.filter((b) => (b.date || b.eventDate) === selectedDateStr);
  const isSelectedDateBlockedAllDay =
    blockedDates.includes(selectedDateStr) ||
    blockedSlots.some((s) => s.date === selectedDateStr && s.time === 'ALL_DAY');
  const selectedDateBlockedSlots = blockedSlots.filter((s) => s.date === selectedDateStr && s.time !== 'ALL_DAY');

  // Stats calculation
  const totalBookingsCount = bookings.length;
  const paidDepositsCount = bookings.filter((b) => b.depositStatus === 'paid').length;
  const pendingDepositsCount = bookings.filter((b) => b.depositStatus === 'pending').length;

  return (
    <div className="min-h-screen bg-sand-dark text-charcoal font-sans flex flex-col antialiased selection:bg-gold selection:text-charcoal" id="standalone-calendar-app">
      
      {/* ======================================================== */}
      {/*                 STANDALONE TOP NAVIGATION                */}
      {/* ======================================================== */}
      <header className="bg-cream border-b border-sand-dark sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          
          {/* Logo & Live Sync Indicator */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gold/20 border border-gold flex items-center justify-center text-gold shadow-sm">
              <CalendarIcon className="w-6 h-6 text-gold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight leading-none">
                  R&J Catering <span className="text-gold">Calendar</span>
                </h1>
                <span className="bg-sand border border-sand-dark/60 text-white font-mono text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                  STANDALONE
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[11px] font-mono font-bold px-2 py-0.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Sync Across All Devices
                </span>
                <span className="text-xs text-charcoal-light hidden sm:inline">• Real-time Firestore Cloud</span>
              </div>
            </div>
          </div>

          {/* Quick Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-between md:justify-end">
            
            {/* View Switcher: Month Grid vs List */}
            <div className="flex items-center bg-sand p-1 rounded-xl border border-sand-dark/60">
              <button
                onClick={() => setActiveTab('month')}
                className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                  activeTab === 'month' ? 'bg-gold text-charcoal shadow' : 'text-charcoal-light hover:text-white'
                }`}
              >
                Month Grid
              </button>
              <button
                onClick={() => setActiveTab('list')}
                className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                  activeTab === 'list' ? 'bg-gold text-charcoal shadow' : 'text-charcoal-light hover:text-white'
                }`}
              >
                All Bookings ({bookings.length})
              </button>
            </div>

            {/* Direct Copy Calendar Link Button */}
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 bg-sand hover:bg-sand-dark text-white font-bold text-xs rounded-xl border border-sand-dark/80 flex items-center gap-1.5 transition-all shadow cursor-pointer"
              title="Copy direct link to this calendar"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-gold" />}
              <span>{copiedLink ? 'Link Copied!' : 'Copy Link'}</span>
            </button>

            {/* Add Booking Quick Button */}
            <button
              onClick={() => {
                setSelectedDateStr(todayStr);
                setShowAddBookingModal(true);
              }}
              className="px-3.5 py-1.5 bg-gold hover:bg-gold-light text-charcoal font-black text-xs rounded-xl shadow cursor-pointer transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Booking</span>
            </button>

            {/* Return to website link */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '';
                window.location.reload();
              }}
              className="px-2.5 py-1.5 text-charcoal-light hover:text-white text-xs font-semibold flex items-center gap-1 underline underline-offset-4"
              title="Open full restaurant website"
            >
              <span>Website</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Quick Stats & Filters Strip */}
        <div className="bg-sand border-t border-sand-dark px-3 sm:px-6 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
            
            {/* Brand Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase text-charcoal-light flex items-center gap-1">
                <Filter className="w-3 h-3 text-gold" /> Filter:
              </span>
              <button
                onClick={() => setBrandFilter('all')}
                className={`px-2.5 py-0.5 rounded-md font-bold text-xs transition-all cursor-pointer ${
                  brandFilter === 'all' ? 'bg-gold text-charcoal shadow' : 'text-charcoal-light hover:text-white'
                }`}
              >
                All Events ({bookings.length})
              </button>
              <button
                onClick={() => setBrandFilter('mexican')}
                className={`px-2.5 py-0.5 rounded-md font-bold text-xs transition-all cursor-pointer ${
                  brandFilter === 'mexican' ? 'bg-terracotta text-white shadow' : 'text-charcoal-light hover:text-white'
                }`}
              >
                🌮 Oaxacan
              </button>
              <button
                onClick={() => setBrandFilter('hibachi')}
                className={`px-2.5 py-0.5 rounded-md font-bold text-xs transition-all cursor-pointer ${
                  brandFilter === 'hibachi' ? 'bg-red-600 text-white shadow' : 'text-charcoal-light hover:text-white'
                }`}
              >
                🔥 Hibachi
              </button>
            </div>

            {/* Quick Stat Counter Badges */}
            <div className="flex items-center gap-3">
              <span className="text-charcoal-light text-[11px]">
                Total: <strong className="text-white font-mono">{totalBookingsCount}</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Paid: <strong className="font-mono">{paidDepositsCount}</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-amber-400">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                Pending: <strong className="font-mono">{pendingDepositsCount}</strong>
              </span>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-charcoal-light absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search client, phone, date..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-2.5 py-1 text-xs bg-cream text-white placeholder:text-charcoal-light/50 border border-sand-dark rounded-lg focus:outline-none focus:border-gold"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-charcoal-light hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* ======================================================== */}
      {/*                     MAIN BODY CONTENT                    */}
      {/* ======================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 space-y-6">
        
        {activeTab === 'month' ? (
          <div className="space-y-6">
            
            {/* Month Navigation & Grid Card */}
            <div className="bg-cream rounded-3xl p-4 sm:p-6 border border-sand-dark shadow-xl space-y-4">
              
              {/* Header Bar with Month arrows and Today button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-sand p-3 rounded-2xl border border-sand-dark/60">
                <div className="flex items-center gap-3">
                  <button
                    onClick={prevMonth}
                    className="p-2 bg-cream hover:bg-sand-dark border border-sand-dark rounded-xl text-white transition-all cursor-pointer"
                    title="Previous Month"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <h2 className="font-display font-black text-xl sm:text-2xl text-white tracking-wide">
                    {monthNames[month]} {year}
                  </h2>
                  <button
                    onClick={nextMonth}
                    className="p-2 bg-cream hover:bg-sand-dark border border-sand-dark rounded-xl text-white transition-all cursor-pointer"
                    title="Next Month"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goToToday}
                    className="ml-2 px-3 py-1.5 bg-cream hover:bg-sand-dark border border-sand-dark text-gold font-bold text-xs rounded-xl shadow cursor-pointer transition-all"
                  >
                    Today
                  </button>
                </div>

                {/* Status Legend */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-light font-semibold">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-chili inline-block" /> Full Day Blocked
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" /> Time Block
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Deposit Paid
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" /> Deposit Pending
                  </span>
                </div>
              </div>

              {/* Days of Week */}
              <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs uppercase text-gold">
                <div className="p-1.5">Sun</div>
                <div className="p-1.5">Mon</div>
                <div className="p-1.5">Tue</div>
                <div className="p-1.5">Wed</div>
                <div className="p-1.5">Thu</div>
                <div className="p-1.5">Fri</div>
                <div className="p-1.5">Sat</div>
              </div>

              {/* 42 Calendar Cells */}
              <div className="grid grid-cols-7 gap-1 sm:gap-2">
                {calendarDays.map((cell) => {
                  const dayBookings = filteredBookings.filter((b) => (b.date || b.eventDate) === cell.dateStr);
                  const isBlockedAllDay =
                    blockedDates.includes(cell.dateStr) ||
                    blockedSlots.some((s) => s.date === cell.dateStr && s.time === 'ALL_DAY');
                  const daySlots = blockedSlots.filter((s) => s.date === cell.dateStr && s.time !== 'ALL_DAY');
                  const isSelected = cell.dateStr === selectedDateStr;

                  return (
                    <div
                      key={cell.dateStr}
                      onClick={() => setSelectedDateStr(cell.dateStr)}
                      className={`min-h-[95px] sm:min-h-[115px] p-1.5 sm:p-2 rounded-2xl border text-left cursor-pointer transition-all flex flex-col justify-between relative select-none ${
                        !cell.isCurrentMonth
                          ? 'opacity-30 bg-cream/30 border-sand-dark/20'
                          : isSelected
                          ? 'bg-sand border-2 border-gold ring-4 ring-gold/20 shadow-2xl z-10'
                          : isBlockedAllDay
                          ? 'bg-chili/10 border-chili/50 hover:bg-chili/20'
                          : dayBookings.length > 0
                          ? 'bg-cream-light border-sand-dark hover:border-gold/60'
                          : 'bg-cream border-sand-dark/60 hover:border-sand-dark'
                      }`}
                    >
                      {/* Cell Header */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs sm:text-sm font-black px-1.5 py-0.5 rounded-md ${
                            cell.isToday
                              ? 'bg-gold text-charcoal font-black shadow'
                              : isSelected
                              ? 'text-gold'
                              : cell.isCurrentMonth
                              ? 'text-white'
                              : 'text-charcoal-light/60'
                          }`}
                        >
                          {cell.dayNum}
                        </span>

                        {isBlockedAllDay && (
                          <span className="bg-chili text-white text-[9px] font-mono font-black px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow">
                            <Lock className="w-2.5 h-2.5" />
                            <span className="hidden sm:inline">CLOSED</span>
                          </span>
                        )}

                        {!isBlockedAllDay && daySlots.length > 0 && (
                          <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[9px] font-mono font-bold px-1 rounded flex items-center gap-0.5">
                            <Clock className="w-2.5 h-2.5" />
                            <span>{daySlots.length} blk</span>
                          </span>
                        )}
                      </div>

                      {/* Chips Area */}
                      <div className="space-y-1 my-1 flex-1 overflow-hidden">
                        {isBlockedAllDay && (
                          <div className="text-[10px] text-chili font-bold italic truncate bg-chili/10 px-1 py-0.5 rounded">
                            Day Closed
                          </div>
                        )}

                        {!isBlockedAllDay &&
                          daySlots.map((slot, sIdx) => (
                            <div
                              key={slot.id || sIdx}
                              className="text-[9px] font-mono bg-amber-500/15 border border-amber-500/30 text-amber-400 px-1 py-0.5 rounded truncate flex items-center gap-1"
                            >
                              <Lock className="w-2.5 h-2.5 shrink-0" />
                              <span className="truncate">
                                {format12h(slot.time)} {slot.endTime ? `– ${format12h(slot.endTime)}` : ''}
                              </span>
                            </div>
                          ))}

                        {dayBookings.slice(0, 2).map((b) => {
                          const isPaid = b.depositStatus === 'paid';
                          const isPending = b.depositStatus === 'pending';
                          const isHibachi = b.category === 'hibachi' || b.brand === 'hibachi';

                          return (
                            <div
                              key={b.id}
                              className={`text-[9px] font-mono font-bold px-1 py-0.5 rounded truncate flex items-center justify-between ${
                                b.status === 'approved'
                                  ? 'bg-cactus/20 border border-cactus/40 text-cactus-light'
                                  : b.status === 'canceled'
                                  ? 'bg-black/20 text-charcoal-light line-through'
                                  : 'bg-gold/20 border border-gold/40 text-gold'
                              }`}
                            >
                              <div className="flex items-center gap-1 truncate">
                                <span>{isHibachi ? '🔥' : '🌮'}</span>
                                <span className="truncate">{b.customerName.split(' ')[0]}</span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                {isPaid && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                                {isPending && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                                <span className="text-[8px] opacity-80">{b.time || b.eventStartTime}</span>
                              </div>
                            </div>
                          );
                        })}

                        {dayBookings.length > 2 && (
                          <div className="text-[8px] font-mono text-gold font-bold text-right pr-0.5">
                            +{dayBookings.length - 2} more
                          </div>
                        )}
                      </div>

                      {/* Cell Footer */}
                      <div className="pt-1 border-t border-sand-dark/30 text-[9px] text-charcoal-light flex justify-between items-center">
                        <span>{dayBookings.length > 0 ? `${dayBookings.length} event` : 'Free'}</span>
                        {isSelected && <span className="text-gold font-bold uppercase text-[8px]">Selected</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ======================================================== */}
            {/*         SELECTED DATE DETAIL & DISPATCH CONTROL PANEL    */}
            {/* ======================================================== */}
            <div className="bg-cream border-2 border-gold/40 rounded-3xl p-4 sm:p-6 space-y-6 shadow-2xl">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sand-dark pb-4 gap-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gold tracking-widest block">Selected Calendar Date</span>
                  <h3 className="font-display text-2xl sm:text-3xl text-white font-black flex items-center gap-3">
                    <span>{selectedDateStr}</span>
                    {isSelectedDateBlockedAllDay ? (
                      <span className="bg-chili text-white text-xs font-mono font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow">
                        <Lock className="w-3.5 h-3.5" /> Full Day Blocked / Closed
                      </span>
                    ) : (
                      <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                        <Unlock className="w-3.5 h-3.5" /> Open For Catering
                      </span>
                    )}
                  </h3>
                </div>

                {/* Day Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => toggleFullDayBlock(selectedDateStr)}
                    className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow cursor-pointer ${
                      isSelectedDateBlockedAllDay
                        ? 'bg-cactus hover:bg-cactus-dark text-white'
                        : 'bg-chili hover:bg-chili-dark text-white'
                    }`}
                  >
                    {isSelectedDateBlockedAllDay ? (
                      <>
                        <Unlock className="w-4 h-4" /> Re-Open This Day
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" /> Block / Close Full Day
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setShowAddBookingModal(true)}
                    className="px-4 py-2 bg-gold hover:bg-gold-light text-charcoal font-black text-xs rounded-xl shadow cursor-pointer transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Reservation for {selectedDateStr}</span>
                  </button>
                </div>
              </div>

              {/* 2-Column Details: Left: Time Block Manager | Right: Bookings List */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left: Time Range Blocks */}
                <div className="lg:col-span-5 space-y-4 bg-sand p-4 rounded-2xl border border-sand-dark/60">
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5 border-b border-sand-dark pb-2">
                    <Clock className="w-4 h-4 text-cactus-light" />
                    Block Time Slot Range on {selectedDateStr}
                  </h4>

                  {/* Preset Buttons */}
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal-light uppercase mb-1">Quick Presets</label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Morning (8am - 12pm)', start: '08:00', end: '12:00' },
                        { label: 'Lunch (11am - 2pm)', start: '11:00', end: '14:00' },
                        { label: 'Afternoon (12pm - 5pm)', start: '12:00', end: '17:00' },
                        { label: 'Dinner (5pm - 9pm)', start: '17:00', end: '21:00' }
                      ].map((p, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSlotStartTimeInput(p.start);
                            setSlotEndTimeInput(p.end);
                          }}
                          className="text-[10px] bg-cream hover:bg-sand-dark text-white px-2 py-1 rounded-lg border border-sand-dark font-medium transition-all cursor-pointer"
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Start & End Selectors */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-charcoal-light uppercase mb-1">From</label>
                      <select
                        value={slotStartTimeInput}
                        onChange={(e) => setSlotStartTimeInput(e.target.value)}
                        className="w-full text-xs bg-cream text-white border border-sand-dark rounded-xl p-2 font-semibold focus:outline-none"
                      >
                        {TIME_OPTIONS.map((t) => (
                          <option key={`st-${t.value}`} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-charcoal-light uppercase mb-1">To</label>
                      <select
                        value={slotEndTimeInput}
                        onChange={(e) => setSlotEndTimeInput(e.target.value)}
                        className="w-full text-xs bg-cream text-white border border-sand-dark rounded-xl p-2 font-semibold focus:outline-none"
                      >
                        {TIME_OPTIONS.map((t) => (
                          <option key={`et-${t.value}`} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Reason */}
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal-light uppercase mb-1">Reason / Note</label>
                    <input
                      type="text"
                      value={slotReasonInput}
                      onChange={(e) => setSlotReasonInput(e.target.value)}
                      placeholder="e.g. Kitchen Prep, Private Gig"
                      className="w-full text-xs bg-cream text-white border border-sand-dark rounded-xl p-2 focus:outline-none placeholder:text-charcoal-light/50"
                    />
                  </div>

                  <button
                    onClick={() => addTimeSlotBlock(selectedDateStr, slotStartTimeInput, slotEndTimeInput, slotReasonInput)}
                    className="w-full bg-cactus hover:bg-cactus-dark text-white font-bold text-xs py-2.5 rounded-xl shadow cursor-pointer transition-all flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Block {format12h(slotStartTimeInput)} to {format12h(slotEndTimeInput)}</span>
                  </button>

                  {/* Active time blocks on this date */}
                  <div className="pt-2 border-t border-sand-dark space-y-2">
                    <span className="text-[10px] font-bold uppercase text-charcoal-light">
                      Blocked Ranges on This Date ({selectedDateBlockedSlots.length}):
                    </span>
                    {selectedDateBlockedSlots.length === 0 ? (
                      <p className="text-xs text-charcoal-light/60 italic">No specific time ranges blocked.</p>
                    ) : (
                      <div className="space-y-1.5">
                        {selectedDateBlockedSlots.map((s, idx) => (
                          <div
                            key={s.id || idx}
                            className="flex items-center justify-between bg-cream p-2 rounded-xl border border-sand-dark text-xs"
                          >
                            <div>
                              <div className="font-mono font-bold text-amber-400 flex items-center gap-1">
                                <Lock className="w-3 h-3 text-amber-400" />
                                {format12h(s.time)} – {s.endTime ? format12h(s.endTime) : format12h(s.time)}
                              </div>
                              <p className="text-[10px] text-charcoal-light italic">{s.reason || 'Blocked slot'}</p>
                            </div>
                            <button
                              onClick={() => removeTimeSlotBlock(s)}
                              className="text-chili hover:text-chili-dark p-1.5 rounded-lg hover:bg-chili/10 cursor-pointer"
                              title="Delete block"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Bookings List for Selected Date */}
                <div className="lg:col-span-7 space-y-3">
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between border-b border-sand-dark pb-2">
                    <span>Bookings on {selectedDateStr} ({selectedDateBookings.length})</span>
                    <span className="text-[10px] font-mono text-gold">Live Firestore Sync</span>
                  </h4>

                  {selectedDateBookings.length === 0 ? (
                    <div className="p-8 bg-sand/40 rounded-2xl border border-sand-dark text-center space-y-2">
                      <p className="text-sm text-charcoal-light italic">No reservations booked on this date yet.</p>
                      <button
                        onClick={() => setShowAddBookingModal(true)}
                        className="text-xs text-gold underline font-bold cursor-pointer"
                      >
                        + Add a reservation for a phone or walk-in client
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {selectedDateBookings.map((b) => {
                        const isHibachi = b.category === 'hibachi' || b.brand === 'hibachi';
                        const depStatus = b.depositStatus || 'none';

                        return (
                          <div
                            key={b.id}
                            className={`p-4 rounded-2xl border text-xs space-y-3 shadow-lg transition-all ${
                              b.status === 'approved'
                                ? 'bg-cactus/10 border-cactus/40'
                                : b.status === 'canceled'
                                ? 'bg-black/30 border-sand-dark/40 text-charcoal-light opacity-70'
                                : 'bg-gold/10 border-gold/40'
                            }`}
                          >
                            {/* Card Top */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono font-bold bg-sand px-2 py-0.5 rounded text-white text-[10px]">
                                  #{b.id}
                                </span>
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                    isHibachi
                                      ? 'bg-red-500/20 text-red-400 border-red-500/40'
                                      : 'bg-terracotta/20 text-terracotta border-terracotta/40'
                                  }`}
                                >
                                  {isHibachi ? '🔥 Live Hibachi' : '🌮 Oaxacan Tacos'}
                                </span>
                                {b.eventType && (
                                  <span className="text-[10px] bg-sand text-charcoal px-2 py-0.5 rounded-full border border-sand-dark">
                                    {b.eventType}
                                  </span>
                                )}
                                {b.addedBy && (
                                  <span className="text-[10px] font-mono text-charcoal-light flex items-center gap-0.5">
                                    <User className="w-3 h-3 text-gold" /> {b.addedBy}
                                  </span>
                                )}
                              </div>

                              {/* Deposit Status Dropdown */}
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] uppercase font-bold text-charcoal-light">Deposit:</span>
                                <select
                                  value={depStatus}
                                  onChange={(e) =>
                                    handleUpdateDepositStatus(b.id, e.target.value as 'paid' | 'pending' | 'none')
                                  }
                                  className={`text-[10px] font-mono font-bold px-2 py-1 rounded-lg border cursor-pointer focus:outline-none ${
                                    depStatus === 'paid'
                                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                                      : depStatus === 'pending'
                                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                                      : 'bg-gray-500/20 border-gray-500/40 text-charcoal-light'
                                  }`}
                                >
                                  <option value="paid" className="bg-cream text-white">Paid</option>
                                  <option value="pending" className="bg-cream text-white">Pending</option>
                                  <option value="none" className="bg-cream text-white">None</option>
                                </select>
                              </div>
                            </div>

                            {/* Client & Event Info */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-charcoal-light p-3 bg-cream rounded-xl border border-sand-dark/60">
                              <p>
                                <strong className="text-white">Client:</strong> {b.customerName}
                              </p>
                              <p>
                                <strong className="text-white">Phone:</strong> {b.phone || b.customerPhone}
                              </p>
                              <p>
                                <strong className="text-white">Time:</strong>{' '}
                                <span className="text-gold font-bold">
                                  {format12h(b.time || b.eventStartTime)}{' '}
                                  {b.eventEndTime ? `– ${format12h(b.eventEndTime)}` : ''}
                                </span>
                              </p>
                              <p>
                                <strong className="text-white">Guests:</strong> {b.guestCount} people
                              </p>
                              {b.eventAddress && (
                                <p className="col-span-1 sm:col-span-2">
                                  <strong className="text-white">Address:</strong> {b.eventAddress}
                                </p>
                              )}
                              {(b.notes || b.specialRequests) && (
                                <p className="col-span-1 sm:col-span-2 text-[11px] italic bg-sand p-2 rounded-lg border border-sand-dark/40 text-white">
                                  <strong>Notes:</strong> {b.notes || b.specialRequests}
                                </p>
                              )}
                              {b.totalEstimate !== undefined && (
                                <p className="col-span-1 sm:col-span-2 font-mono font-bold text-white text-sm">
                                  Estimated Total: ${b.totalEstimate}
                                </p>
                              )}
                            </div>

                            {/* Actions Bar */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-sand-dark/40">
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => handleUpdateStatus(b.id, 'approved')}
                                  className={`px-3 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer transition-all ${
                                    b.status === 'approved'
                                      ? 'bg-cactus text-white shadow'
                                      : 'bg-sand hover:bg-cactus/40 text-charcoal-light'
                                  }`}
                                >
                                  <Check className="w-3 h-3" /> Approved
                                </button>
                                <button
                                  onClick={() => handleUpdateStatus(b.id, 'canceled')}
                                  className={`px-3 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer transition-all ${
                                    b.status === 'canceled'
                                      ? 'bg-chili text-white shadow'
                                      : 'bg-sand hover:bg-chili/40 text-charcoal-light'
                                  }`}
                                >
                                  <X className="w-3 h-3" /> Cancel
                                </button>
                              </div>

                              <button
                                onClick={() => handleDeleteBooking(b.id)}
                                className="text-chili hover:text-chili-dark p-1.5 rounded-lg hover:bg-chili/10 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Delete
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>
        ) : (
          /* ======================================================== */
          /*                 ALL BOOKINGS LIST / TABLE                */
          /* ======================================================== */
          <div className="bg-cream rounded-3xl p-4 sm:p-6 border border-sand-dark shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sand-dark pb-3 gap-3">
              <div>
                <h3 className="font-display text-2xl text-white font-black">All Reserved Bookings Dispatch</h3>
                <p className="text-xs text-charcoal-light">Master list of all current reservations across both brands</p>
              </div>
              <button
                onClick={() => {
                  setSelectedDateStr(todayStr);
                  setShowAddBookingModal(true);
                }}
                className="px-4 py-2 bg-gold hover:bg-gold-light text-charcoal font-black text-xs rounded-xl shadow cursor-pointer transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add New Booking
              </button>
            </div>

            {filteredBookings.length === 0 ? (
              <div className="p-12 text-center text-charcoal-light italic">
                No bookings found matching your search filters.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-charcoal-light">
                  <thead className="bg-sand text-gold font-bold uppercase text-[10px] border-b border-sand-dark">
                    <tr>
                      <th className="p-3">Event Date</th>
                      <th className="p-3">Client</th>
                      <th className="p-3">Brand</th>
                      <th className="p-3">Time</th>
                      <th className="p-3">Guests</th>
                      <th className="p-3">Deposit</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand-dark/40">
                    {filteredBookings.map((b) => {
                      const isHibachi = b.category === 'hibachi' || b.brand === 'hibachi';
                      return (
                        <tr key={b.id} className="hover:bg-sand/30 transition-all">
                          <td className="p-3 font-mono font-bold text-white whitespace-nowrap">
                            {b.date || b.eventDate}
                          </td>
                          <td className="p-3">
                            <div className="font-bold text-white">{b.customerName}</div>
                            <div className="text-[10px] opacity-75">{b.phone || b.customerPhone}</div>
                          </td>
                          <td className="p-3">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                isHibachi
                                  ? 'bg-red-500/20 text-red-400 border-red-500/40'
                                  : 'bg-terracotta/20 text-terracotta border-terracotta/40'
                              }`}
                            >
                              {isHibachi ? '🔥 Hibachi' : '🌮 Oaxacan'}
                            </span>
                          </td>
                          <td className="p-3 font-mono text-gold whitespace-nowrap">
                            {format12h(b.time || b.eventStartTime)}
                          </td>
                          <td className="p-3 font-mono font-bold text-white">{b.guestCount}</td>
                          <td className="p-3">
                            <select
                              value={b.depositStatus || 'none'}
                              onChange={(e) =>
                                handleUpdateDepositStatus(b.id, e.target.value as 'paid' | 'pending' | 'none')
                              }
                              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border cursor-pointer focus:outline-none ${
                                b.depositStatus === 'paid'
                                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                                  : b.depositStatus === 'pending'
                                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                                  : 'bg-gray-500/20 border-gray-500/40 text-charcoal-light'
                              }`}
                            >
                              <option value="paid" className="bg-cream text-white">Paid</option>
                              <option value="pending" className="bg-cream text-white">Pending</option>
                              <option value="none" className="bg-cream text-white">None</option>
                            </select>
                          </td>
                          <td className="p-3">
                            <span
                              className={`font-mono text-[9px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                                b.status === 'approved'
                                  ? 'bg-cactus/20 border-cactus/40 text-cactus-light'
                                  : b.status === 'canceled'
                                  ? 'bg-chili/20 border-chili/40 text-chili'
                                  : 'bg-gold/20 border-gold/40 text-gold'
                              }`}
                            >
                              {b.status || 'pending'}
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-2 whitespace-nowrap">
                            <button
                              onClick={() => {
                                setSelectedDateStr(b.date || b.eventDate || todayStr);
                                setActiveTab('month');
                              }}
                              className="text-gold hover:underline font-bold text-[11px]"
                            >
                              View Date
                            </button>
                            <button
                              onClick={() => handleDeleteBooking(b.id)}
                              className="text-chili hover:text-chili-dark p-1"
                              title="Delete reservation"
                            >
                              <Trash2 className="w-3.5 h-3.5 inline" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/*              ADD MANUAL BOOKING POPUP MODAL              */}
      {/* ======================================================== */}
      {showAddBookingModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-cream border border-gold/40 rounded-3xl max-w-xl w-full p-4 sm:p-6 text-white shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-sand-dark pb-3">
              <div>
                <h4 className="font-display font-black text-xl text-white">Add Direct Reservation</h4>
                <p className="text-xs text-charcoal-light">Saves directly to Firestore and updates on all devices</p>
              </div>
              <button
                onClick={() => setShowAddBookingModal(false)}
                className="p-1 rounded-lg text-charcoal-light hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateManualBooking} className="space-y-3 text-xs">
              {/* Date & Brand */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Event Date</label>
                  <input
                    type="date"
                    value={selectedDateStr}
                    onChange={(e) => setSelectedDateStr(e.target.value)}
                    required
                    className="w-full p-2.5 bg-sand border border-sand-dark rounded-xl text-white font-mono focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Catering Brand</label>
                  <select
                    value={manualBrand}
                    onChange={(e) => setManualBrand(e.target.value as 'mexican' | 'hibachi')}
                    className="w-full p-2.5 bg-sand border border-sand-dark rounded-xl text-white font-bold focus:outline-none"
                  >
                    <option value="mexican">🌮 Oaxacan Artisan Tacos</option>
                    <option value="hibachi">🔥 Live Japanese Hibachi</option>
                  </select>
                </div>
              </div>

              {/* Client Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Client Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maria Gonzalez"
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    className="w-full p-2.5 bg-sand border border-sand-dark rounded-xl text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(805) 555-0199"
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    className="w-full p-2.5 bg-sand border border-sand-dark rounded-xl text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Time Range & Guests */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Start Time</label>
                  <select
                    value={manualStartTime}
                    onChange={(e) => setManualStartTime(e.target.value)}
                    className="w-full p-2 bg-sand border border-sand-dark rounded-xl text-white font-mono focus:outline-none"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`mst-${t.value}`} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">End Time</label>
                  <select
                    value={manualEndTime}
                    onChange={(e) => setManualEndTime(e.target.value)}
                    className="w-full p-2 bg-sand border border-sand-dark rounded-xl text-white font-mono focus:outline-none"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`met-${t.value}`} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Guests</label>
                  <input
                    type="number"
                    min="10"
                    max="1000"
                    value={manualGuestCount}
                    onChange={(e) => setManualGuestCount(Number(e.target.value))}
                    className="w-full p-2 bg-sand border border-sand-dark rounded-xl text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              {/* Deposit, Added By & Price */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Deposit Status</label>
                  <select
                    value={manualDepositStatus}
                    onChange={(e) => setManualDepositStatus(e.target.value as 'paid' | 'pending' | 'none')}
                    className="w-full p-2 bg-sand border border-sand-dark rounded-xl text-white font-bold focus:outline-none"
                  >
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                    <option value="none">None</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Added By</label>
                  <input
                    type="text"
                    placeholder="Owner name"
                    value={manualAddedBy}
                    onChange={(e) => setManualAddedBy(e.target.value)}
                    className="w-full p-2 bg-sand border border-sand-dark rounded-xl text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-charcoal-light mb-1">Total ($)</label>
                  <input
                    type="number"
                    value={manualEstimate}
                    onChange={(e) => setManualEstimate(Number(e.target.value))}
                    className="w-full p-2 bg-sand border border-sand-dark rounded-xl text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block font-bold uppercase text-charcoal-light mb-1">Special Notes / Requests</label>
                <textarea
                  rows={2}
                  value={manualNotes}
                  onChange={(e) => setManualNotes(e.target.value)}
                  placeholder="e.g. Asada & Pastor, Horchata, backyard setup"
                  className="w-full p-2 bg-sand border border-sand-dark rounded-xl text-white focus:outline-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-sand-dark">
                <button
                  type="button"
                  onClick={() => setShowAddBookingModal(false)}
                  className="px-4 py-2 bg-sand hover:bg-sand-dark text-white rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 bg-gold hover:bg-gold-light text-charcoal font-black rounded-xl shadow cursor-pointer transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving to Cloud...' : 'Save Reservation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
