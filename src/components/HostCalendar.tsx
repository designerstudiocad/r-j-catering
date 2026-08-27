import React, { useState } from 'react';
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
  AlertTriangle,
  UserCheck,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Users,
  DollarSign,
  Filter,
  ShieldAlert,
  CheckCircle2,
  Clock3,
  User,
  Radio
} from 'lucide-react';
import { CustomCateringBooking, BlockedSlot } from '../types';
import {
  addBooking,
  updateBooking,
  deleteBooking,
  addBlockedSlot as addBlockedSlotToFirestore,
  deleteBlockedSlot as deleteBlockedSlotFromFirestore
} from '../firebase';

interface HostCalendarProps {
  currentBrand: 'mexican' | 'hibachi';
  bookings: CustomCateringBooking[];
  setBookings: React.Dispatch<React.SetStateAction<CustomCateringBooking[]>>;
  blockedDates: string[];
  setBlockedDates: React.Dispatch<React.SetStateAction<string[]>>;
  blockedSlots: BlockedSlot[];
  setBlockedSlots: React.Dispatch<React.SetStateAction<BlockedSlot[]>>;
  meatsOptions: { id: string; name: string }[];
  aguasOptions: { id: string; name: string }[];
}

export const TIME_OPTIONS = [
  { value: '08:00', label: '8:00 AM' },
  { value: '08:30', label: '8:30 AM' },
  { value: '09:00', label: '9:00 AM' },
  { value: '09:30', label: '9:30 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '10:30', label: '10:30 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '11:30', label: '11:30 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '12:30', label: '12:30 PM' },
  { value: '13:00', label: '1:00 PM' },
  { value: '13:30', label: '1:30 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '14:30', label: '2:30 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '15:30', label: '3:30 PM' },
  { value: '16:00', label: '4:00 PM' },
  { value: '16:30', label: '4:30 PM' },
  { value: '17:00', label: '5:00 PM' },
  { value: '17:30', label: '5:30 PM' },
  { value: '18:00', label: '6:00 PM' },
  { value: '18:30', label: '6:30 PM' },
  { value: '19:00', label: '7:00 PM' },
  { value: '19:30', label: '7:30 PM' },
  { value: '20:00', label: '8:00 PM' },
  { value: '20:30', label: '8:30 PM' },
  { value: '21:00', label: '9:00 PM' },
  { value: '21:30', label: '9:30 PM' },
  { value: '22:00', label: '10:00 PM' },
  { value: '22:30', label: '10:30 PM' },
  { value: '23:00', label: '11:00 PM' }
];

export const format12h = (timeStr?: string): string => {
  if (!timeStr) return '';
  const match = TIME_OPTIONS.find(t => t.value === timeStr);
  if (match) return match.label;
  const [hStr, mStr] = timeStr.split(':');
  const h = parseInt(hStr, 10);
  const m = mStr || '00';
  const ampm = h >= 12 ? 'PM' : 'AM';
  const displayH = h % 12 === 0 ? 12 : h % 12;
  return `${displayH}:${m} ${ampm}`;
};

export default function HostCalendar({
  currentBrand,
  bookings,
  setBookings,
  blockedDates,
  setBlockedDates,
  blockedSlots,
  setBlockedSlots,
  meatsOptions,
  aguasOptions
}: HostCalendarProps) {
  // Calendar view month & year state
  const [currentDate, setCurrentDate] = useState<Date>(() => {
    // Default to July 2026 or current month
    return new Date(2026, 6, 1);
  });

  // Selected date for detailed view & quick management
  const [selectedDateStr, setSelectedDateStr] = useState<string>(() => {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });

  // Brand filter in host console: 'all' | 'mexican' | 'hibachi'
  const [brandFilter, setBrandFilter] = useState<'all' | 'mexican' | 'hibachi'>('all');

  // Time slot block form state (From Start Time to End Time)
  const [slotStartTimeInput, setSlotStartTimeInput] = useState<string>('14:00');
  const [slotEndTimeInput, setSlotEndTimeInput] = useState<string>('18:00');
  const [slotReasonInput, setSlotReasonInput] = useState<string>('Host Private Slot Block');

  // Add Host Manual Booking modal state
  const [showAddBookingModal, setShowAddBookingModal] = useState<boolean>(false);
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualStartTime, setManualStartTime] = useState('17:00');
  const [manualEndTime, setManualEndTime] = useState('20:00');
  const [manualGuestCount, setManualGuestCount] = useState<number>(35);
  const [manualBrand, setManualBrand] = useState<'mexican' | 'hibachi'>(currentBrand);
  const [manualEventType, setManualEventType] = useState('Birthday Fiesta');
  const [manualDepositStatus, setManualDepositStatus] = useState<'paid' | 'pending' | 'none'>('paid');
  const [manualAddedBy, setManualAddedBy] = useState('Owner');
  const [manualEstimate, setManualEstimate] = useState<number>(770);
  const [manualNotes, setManualNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Year & Month calculations
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    const now = new Date();
    setCurrentDate(new Date(now.getFullYear(), now.getMonth(), 1));
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    setSelectedDateStr(`${y}-${m}-${d}`);
  };

  // Generate calendar grid days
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

  // Fill padding days from previous month
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const prevMonthDate = new Date(year, month - 1, day);
    const pY = prevMonthDate.getFullYear();
    const pM = String(prevMonthDate.getMonth() + 1).padStart(2, '0');
    const pD = String(day).padStart(2, '0');
    const dateStr = `${pY}-${pM}-${pD}`;
    calendarDays.push({
      dateStr,
      dayNum: day,
      isCurrentMonth: false,
      isToday: dateStr === todayStr
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(d).padStart(2, '0');
    const dateStr = `${year}-${mStr}-${dStr}`;
    calendarDays.push({
      dateStr,
      dayNum: d,
      isCurrentMonth: true,
      isToday: dateStr === todayStr
    });
  }

  // Fill padding days for next month to complete 6 rows (42 cells)
  const remainingCells = 42 - calendarDays.length;
  for (let n = 1; n <= remainingCells; n++) {
    const nextMonthDate = new Date(year, month + 1, n);
    const nY = nextMonthDate.getFullYear();
    const nM = String(nextMonthDate.getMonth() + 1).padStart(2, '0');
    const nD = String(n).padStart(2, '0');
    const dateStr = `${nY}-${nM}-${nD}`;
    calendarDays.push({
      dateStr,
      dayNum: n,
      isCurrentMonth: false,
      isToday: dateStr === todayStr
    });
  }

  // Filter bookings according to brandFilter (supports 'all', 'mexican' / 'oaxacan', 'hibachi')
  const filteredBookings = bookings.filter(b => {
    if (brandFilter === 'all') return true;
    const bCat = b.category || b.brand || 'mexican';
    if (brandFilter === 'mexican') {
      return bCat === 'mexican' || bCat === 'oaxacan';
    }
    return bCat === 'hibachi';
  });

  // Host Console Actions with Real-Time Firestore persistence
  const toggleFullDayBlock = async (dateStr: string) => {
    try {
      const existingSlot = blockedSlots.find(s => s.date === dateStr && s.time === 'ALL_DAY');
      if (existingSlot && existingSlot.id) {
        await deleteBlockedSlotFromFirestore(existingSlot.id);
      } else if (blockedDates.includes(dateStr)) {
        const slot = blockedSlots.find(s => s.date === dateStr);
        if (slot?.id) await deleteBlockedSlotFromFirestore(slot.id);
        const updated = blockedDates.filter(d => d !== dateStr);
        setBlockedDates(updated);
      } else {
        const newSlotId = `day_${dateStr.replace(/-/g, '')}`;
        await addBlockedSlotToFirestore({
          id: newSlotId,
          date: dateStr,
          time: 'ALL_DAY',
          reason: 'Closed by Host'
        });
      }
    } catch (e) {
      console.error('Error toggling full day block in Firestore:', e);
    }
  };

  const addTimeSlotBlock = async (dateStr: string, startTime: string, endTime: string, reason: string) => {
    if (!dateStr || !startTime || !endTime) return;
    if (startTime >= endTime) {
      alert('Please select an End Time that is later than the Start Time.');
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
      await addBlockedSlotToFirestore(newSlot);
    } catch (e) {
      console.error('Error adding blocked slot to Firestore:', e);
    }
  };

  const removeTimeSlotBlock = async (targetSlot: BlockedSlot | string | number) => {
    try {
      if (typeof targetSlot === 'object' && targetSlot.id) {
        await deleteBlockedSlotFromFirestore(targetSlot.id);
      } else if (typeof targetSlot === 'string') {
        const match = blockedSlots.find(s => s.id === targetSlot || (s.time === targetSlot && s.date === selectedDateStr));
        if (match?.id) await deleteBlockedSlotFromFirestore(match.id);
      }
    } catch (e) {
      console.error('Error deleting blocked slot from Firestore:', e);
    }
  };

  const handleApproveBooking = async (id: string) => {
    try {
      await updateBooking(id, { status: 'approved' });
    } catch (e) {
      console.error('Error approving booking in Firestore:', e);
    }
  };

  const handleDenyBooking = async (id: string) => {
    try {
      await updateBooking(id, { status: 'canceled' });
    } catch (e) {
      console.error('Error canceling booking in Firestore:', e);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (confirm(`Delete reservation record #${id}? This will sync across all devices.`)) {
      try {
        await deleteBooking(id);
      } catch (e) {
        console.error('Error deleting booking in Firestore:', e);
      }
    }
  };

  const handleUpdateDepositStatus = async (id: string, newDepositStatus: 'paid' | 'pending' | 'none') => {
    try {
      await updateBooking(id, { depositStatus: newDepositStatus });
    } catch (e) {
      console.error('Error updating deposit status in Firestore:', e);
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
        addedBy: manualAddedBy || 'Host/Owner',
        eventAddress: 'Host Console Direct Booking',
        baseStyle: manualBrand === 'mexican' ? 'tacos-rice-beans-aguas' : 'option1',
        selectedMeats: manualBrand === 'mexican' ? ['asada', 'pastor'] : [],
        selectedAguas: manualBrand === 'mexican' ? ['horchata'] : [],
        serviceType: 'live-chef',
        specialRequests: manualNotes ? `[Host Note]: ${manualNotes}` : 'Added via Owner Console',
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
      alert('Failed to save booking to Firestore. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Selected date data helpers
  const selectedDateBookings = filteredBookings.filter(b => (b.date || b.eventDate) === selectedDateStr);
  const isSelectedDateBlockedAllDay = blockedDates.includes(selectedDateStr) || blockedSlots.some(s => s.date === selectedDateStr && s.time === 'ALL_DAY');
  const selectedDateBlockedSlots = blockedSlots.filter(s => s.date === selectedDateStr && s.time !== 'ALL_DAY');

  return (
    <div className="bg-cream border-2 border-dashed border-gold/40 rounded-3xl p-4 sm:p-6 mb-10 shadow-xl text-left space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-sand-dark pb-4">
        <div>
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-gold" />
            <h3 className="font-display text-2xl text-gold font-extrabold tracking-tight">
              Owner / Host Master Calendar
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Firestore Cloud Sync Active
            </span>
            <p className="font-sans text-xs text-charcoal-light">
              Shared real-time availability across both partners on any device.
            </p>
          </div>
        </div>

        {/* Brand Filter & Today Button */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Brand Filter Selector (3 Tabs: All, Oaxacan, Hibachi) */}
          <div className="flex items-center bg-sand p-1 rounded-xl border border-sand-dark/60 text-xs">
            <span className="text-[10px] uppercase font-bold text-charcoal-light px-2 flex items-center gap-1">
              <Filter className="w-3 h-3 text-gold" /> Filter:
            </span>
            <button
              onClick={() => setBrandFilter('all')}
              className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
                brandFilter === 'all'
                  ? 'bg-gold text-charcoal shadow'
                  : 'text-charcoal-light hover:text-white'
              }`}
            >
              All Bookings
            </button>
            <button
              onClick={() => setBrandFilter('mexican')}
              className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
                brandFilter === 'mexican'
                  ? 'bg-terracotta text-white shadow'
                  : 'text-charcoal-light hover:text-white'
              }`}
            >
              🌮 Oaxacan
            </button>
            <button
              onClick={() => setBrandFilter('hibachi')}
              className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
                brandFilter === 'hibachi'
                  ? 'bg-red-600 text-white shadow'
                  : 'text-charcoal-light hover:text-white'
              }`}
            >
              🔥 Hibachi
            </button>
          </div>

          <button
            onClick={goToToday}
            className="px-3 py-1.5 bg-sand hover:bg-sand-dark border border-sand-dark/80 text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-all"
          >
            Today
          </button>
        </div>
      </div>

      {/* Month Navigation & Legend Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-cream-light p-3.5 rounded-2xl border border-sand-dark/50">
        <div className="flex items-center gap-3">
          <button
            onClick={prevMonth}
            className="p-1.5 bg-sand hover:bg-sand-dark border border-sand-dark rounded-lg text-white transition-all cursor-pointer"
            title="Previous Month"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h4 className="font-display font-black text-lg text-charcoal tracking-wide">
            {monthNames[month]} {year}
          </h4>
          <button
            onClick={nextMonth}
            className="p-1.5 bg-sand hover:bg-sand-dark border border-sand-dark rounded-lg text-white transition-all cursor-pointer"
            title="Next Month"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-charcoal-light">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-chili border border-chili/50 inline-block" />
            Blocked Full Day
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            Blocked Range
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            Deposit Paid
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
            Deposit Pending
          </span>
        </div>
      </div>

      {/* Month Grid View */}
      <div className="space-y-2">
        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs uppercase text-gold">
          <div className="p-1">Sun</div>
          <div className="p-1">Mon</div>
          <div className="p-1">Tue</div>
          <div className="p-1">Wed</div>
          <div className="p-1">Thu</div>
          <div className="p-1">Fri</div>
          <div className="p-1">Sat</div>
        </div>

        {/* Calendar Day Cells */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {calendarDays.map((cell) => {
            const dayBookings = filteredBookings.filter(b => (b.date || b.eventDate) === cell.dateStr);
            const isBlockedAllDay = blockedDates.includes(cell.dateStr) || blockedSlots.some(s => s.date === cell.dateStr && s.time === 'ALL_DAY');
            const daySlots = blockedSlots.filter(s => s.date === cell.dateStr && s.time !== 'ALL_DAY');
            const isSelected = cell.dateStr === selectedDateStr;

            return (
              <div
                key={cell.dateStr}
                onClick={() => setSelectedDateStr(cell.dateStr)}
                className={`min-h-[90px] sm:min-h-[105px] p-1.5 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between relative select-none ${
                  !cell.isCurrentMonth
                    ? 'opacity-40 bg-cream/30 border-sand-dark/20'
                    : isSelected
                    ? 'bg-sand border-2 border-gold ring-2 ring-gold/40 shadow-lg z-10'
                    : isBlockedAllDay
                    ? 'bg-chili/10 border-chili/40 hover:bg-chili/15'
                    : dayBookings.length > 0
                    ? 'bg-cream-light border-sand-dark/60 hover:border-gold/60'
                    : 'bg-cream-light border-sand-dark/30 hover:border-sand-dark'
                }`}
              >
                {/* Cell Header: Day Number & Indicators */}
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs sm:text-sm font-bold px-1.5 py-0.5 rounded ${
                      cell.isToday
                        ? 'bg-gold text-charcoal font-extrabold shadow'
                        : isSelected
                        ? 'text-gold'
                        : cell.isCurrentMonth
                        ? 'text-charcoal'
                        : 'text-charcoal-light/60'
                    }`}
                  >
                    {cell.dayNum}
                  </span>

                  {/* Lock / Block badge icon */}
                  {isBlockedAllDay && (
                    <span className="bg-chili text-white text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow-sm">
                      <Lock className="w-2.5 h-2.5" />
                      <span className="hidden sm:inline">CLOSED</span>
                    </span>
                  )}
                  {!isBlockedAllDay && daySlots.length > 0 && (
                    <span className="bg-amber-500/20 text-amber-500 border border-amber-500/40 text-[9px] font-mono font-bold px-1 rounded flex items-center gap-0.5" title={`${daySlots.length} time range block(s)`}>
                      <Clock className="w-2.5 h-2.5" />
                      <span>{daySlots.length === 1 ? '1 block' : `${daySlots.length} blocks`}</span>
                    </span>
                  )}
                </div>

                {/* Bookings & Slot Chips inside Cell */}
                <div className="space-y-1 mt-1 flex-1 overflow-hidden">
                  {/* Full Day Block Overlay Text */}
                  {isBlockedAllDay && (
                    <div className="text-[10px] text-chili font-semibold italic truncate bg-chili/10 px-1 rounded">
                      Day Blocked
                    </div>
                  )}

                  {/* Hourly / Range Blocks summary */}
                  {!isBlockedAllDay && daySlots.map((slot, sIdx) => (
                    <div
                      key={slot.id || sIdx}
                      className="text-[9px] font-mono bg-amber-500/15 border border-amber-500/30 text-amber-400 px-1 py-0.5 rounded truncate flex items-center gap-1"
                      title={`Blocked: ${format12h(slot.time)} to ${slot.endTime ? format12h(slot.endTime) : format12h(slot.time)} (${slot.reason || 'Host Slot'})`}
                    >
                      <Lock className="w-2.5 h-2.5 shrink-0 text-amber-400" />
                      <span className="truncate">
                        {format12h(slot.time)} {slot.endTime ? `– ${format12h(slot.endTime)}` : ''}
                      </span>
                    </div>
                  ))}

                  {/* Bookings Chips with Category & Deposit indicator */}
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
                            ? 'bg-black/20 text-charcoal-light/60 line-through'
                            : 'bg-gold/20 border border-gold/40 text-gold'
                        }`}
                        title={`${b.customerName} - ${b.guestCount} guests | Deposit: ${b.depositStatus || 'none'} | Added by: ${b.addedBy || 'N/A'}`}
                      >
                        <div className="flex items-center gap-1 truncate">
                          <span>{isHibachi ? '🔥' : '🌮'}</span>
                          <span className="truncate">{b.customerName.split(' ')[0]}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {isPaid && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Deposit Paid" />}
                          {isPending && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title="Deposit Pending" />}
                          <span className="text-[8px] opacity-80 font-normal">
                            {b.time || b.eventStartTime}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {dayBookings.length > 2 && (
                    <div className="text-[8px] font-mono text-charcoal-light text-right pr-0.5 font-bold">
                      +{dayBookings.length - 2} more
                    </div>
                  )}
                </div>

                {/* Footer status summary bar */}
                <div className="mt-1 pt-1 border-t border-sand-dark/20 text-[9px] text-charcoal-light flex justify-between items-center">
                  <span>
                    {dayBookings.length > 0
                      ? `${dayBookings.length} booking${dayBookings.length > 1 ? 's' : ''}`
                      : 'Free'}
                  </span>
                  {isSelected && (
                    <span className="text-gold font-bold uppercase text-[8px]">Active</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/*        SELECTED DATE INTERACTIVE ACTION & LOG PANEL      */}
      {/* ======================================================== */}
      <div className="bg-cream-light border border-gold/40 rounded-2xl p-4 sm:p-6 space-y-5 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sand-dark pb-3 gap-3">
          <div>
            <span className="text-[10px] uppercase font-bold text-gold tracking-widest block">Selected Calendar Day</span>
            <h4 className="font-display text-xl text-charcoal font-bold flex items-center gap-2">
              <span>{selectedDateStr}</span>
              {isSelectedDateBlockedAllDay ? (
                <span className="bg-chili text-white text-[11px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Lock className="w-3 h-3" /> Full Day Closed
                </span>
              ) : (
                <span className="bg-cactus/20 border border-cactus/40 text-cactus-light text-[11px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Unlock className="w-3 h-3" /> Open For Bookings
                </span>
              )}
            </h4>
          </div>

          {/* Quick Date Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => toggleFullDayBlock(selectedDateStr)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow cursor-pointer ${
                isSelectedDateBlockedAllDay
                  ? 'bg-cactus hover:bg-cactus-dark text-white'
                  : 'bg-chili hover:bg-chili-dark text-white'
              }`}
            >
              {isSelectedDateBlockedAllDay ? (
                <>
                  <Unlock className="w-3.5 h-3.5" /> Re-open Full Day
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" /> Block / Close Full Day
                </>
              )}
            </button>

            <button
              onClick={() => setShowAddBookingModal(true)}
              className="px-3.5 py-1.5 bg-gold hover:bg-gold-light text-charcoal font-bold text-xs rounded-xl shadow cursor-pointer transition-all flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Add Reservation
            </button>
          </div>
        </div>

        {/* Grid layout: Left: Time Block Manager | Right: Bookings list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Hourly & Range Slot Block Manager for Selected Date */}
          <div className="lg:col-span-5 space-y-4 bg-sand/30 p-4 rounded-xl border border-sand-dark/30">
            <div className="flex items-center justify-between border-b border-sand-dark/40 pb-2">
              <h5 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-cactus" />
                Block Time Range on {selectedDateStr}
              </h5>
            </div>

            <div className="space-y-3">
              {/* Quick Range Presets */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-light uppercase mb-1">Quick Presets</label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Morning (8am - 12pm)', start: '08:00', end: '12:00' },
                    { label: 'Lunch (11am - 2pm)', start: '11:00', end: '14:00' },
                    { label: 'Afternoon (12pm - 5pm)', start: '12:00', end: '17:00' },
                    { label: 'Evening (5pm - 9pm)', start: '17:00', end: '21:00' },
                    { label: 'Dinner (6pm - 10pm)', start: '18:00', end: '22:00' },
                  ].map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSlotStartTimeInput(p.start);
                        setSlotEndTimeInput(p.end);
                      }}
                      className="text-[10px] bg-sand/70 hover:bg-sand-dark hover:text-white text-charcoal px-2 py-1 rounded-lg border border-sand-dark/40 font-medium transition-all cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Start & End Time Selectors */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-light uppercase mb-1">From (Start Time)</label>
                  <select
                    value={slotStartTimeInput}
                    onChange={(e) => {
                      const newStart = e.target.value;
                      setSlotStartTimeInput(newStart);
                      if (newStart >= slotEndTimeInput) {
                        const startIdx = TIME_OPTIONS.findIndex(t => t.value === newStart);
                        const nextIdx = Math.min(startIdx + 4, TIME_OPTIONS.length - 1);
                        if (TIME_OPTIONS[nextIdx]) {
                          setSlotEndTimeInput(TIME_OPTIONS[nextIdx].value);
                        }
                      }
                    }}
                    className="w-full text-xs bg-cream text-charcoal border border-sand-dark rounded-lg p-2 focus:outline-none font-semibold"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`start-${t.value}`} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-light uppercase mb-1">To (End Time)</label>
                  <select
                    value={slotEndTimeInput}
                    onChange={(e) => setSlotEndTimeInput(e.target.value)}
                    className="w-full text-xs bg-cream text-charcoal border border-sand-dark rounded-lg p-2 focus:outline-none font-semibold"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`end-${t.value}`} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Reason / Label */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-light uppercase mb-1">Reason / Notes</label>
                <input
                  type="text"
                  value={slotReasonInput}
                  onChange={(e) => setSlotReasonInput(e.target.value)}
                  placeholder="e.g. Kitchen Prep, Private Event, Staff Break"
                  className="w-full text-xs bg-cream text-charcoal border border-sand-dark rounded-lg p-2 focus:outline-none placeholder:text-charcoal-light/40"
                />
              </div>

              <button
                onClick={() => addTimeSlotBlock(selectedDateStr, slotStartTimeInput, slotEndTimeInput, slotReasonInput)}
                className="w-full bg-cactus hover:bg-cactus-dark text-white font-bold text-xs py-2.5 rounded-lg shadow cursor-pointer transition-all flex items-center justify-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Block {format12h(slotStartTimeInput)} to {format12h(slotEndTimeInput)}</span>
              </button>
            </div>

            {/* List of blocked ranges for this date */}
            <div className="space-y-2 pt-2 border-t border-sand-dark/30">
              <span className="text-[10px] font-bold uppercase text-charcoal-light flex items-center justify-between">
                <span>Blocked Time Slots on This Date ({selectedDateBlockedSlots.length}):</span>
              </span>
              {selectedDateBlockedSlots.length === 0 ? (
                <p className="text-[11px] text-charcoal-light/60 italic">No specific time slots blocked for this date.</p>
              ) : (
                <div className="space-y-1.5">
                  {selectedDateBlockedSlots.map((s, idx) => (
                    <div
                      key={s.id || idx}
                      className="flex items-center justify-between bg-cream p-2.5 rounded-lg border border-sand-dark/40 text-xs shadow-sm hover:border-sand-dark transition-all"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-amber-500 flex items-center gap-1">
                            <Lock className="w-3.5 h-3.5 text-amber-500" />
                            {format12h(s.time)} – {s.endTime ? format12h(s.endTime) : format12h(s.time)}
                          </span>
                          <span className="text-[9px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/25 px-1.5 py-0.5 rounded font-bold">
                            {s.time} - {s.endTime || s.time}
                          </span>
                        </div>
                        <p className="text-[10px] text-charcoal-light italic">
                          {s.reason || 'Blocked by host'}
                        </p>
                      </div>
                      <button
                        onClick={() => removeTimeSlotBlock(s)}
                        className="text-chili hover:text-chili-dark p-1.5 rounded-md hover:bg-chili/10 cursor-pointer transition-all"
                        title="Remove time block range"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Bookings List for Selected Date */}
          <div className="lg:col-span-7 space-y-3">
            <h5 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal flex items-center justify-between border-b border-sand-dark/40 pb-2">
              <span>Reservations on {selectedDateStr} ({selectedDateBookings.length})</span>
              <span className="text-[10px] font-mono text-gold">
                {brandFilter === 'all' ? 'All Brands' : brandFilter === 'mexican' ? 'Oaxacan' : 'Hibachi'}
              </span>
            </h5>

            {selectedDateBookings.length === 0 ? (
              <div className="p-6 bg-sand/20 rounded-xl border border-sand-dark/20 text-center space-y-1">
                <p className="text-xs text-charcoal-light italic">No bookings recorded for this date yet.</p>
                <button
                  onClick={() => setShowAddBookingModal(true)}
                  className="text-[11px] text-gold underline font-bold cursor-pointer"
                >
                  + Add manual booking for a phone client
                </button>
              </div>
            ) : (
              <div className="space-y-3 overflow-y-auto max-h-[420px] pr-1">
                {selectedDateBookings.map((b) => {
                  const isHibachi = b.category === 'hibachi' || b.brand === 'hibachi';
                  const depStatus = b.depositStatus || 'none';

                  return (
                    <div
                      key={b.id}
                      className={`p-3.5 rounded-xl border text-xs space-y-2.5 transition-all shadow-sm ${
                        b.status === 'approved'
                          ? 'bg-cactus/10 border-cactus/40'
                          : b.status === 'canceled'
                          ? 'bg-black/10 border-sand-dark/20 text-charcoal-light opacity-75'
                          : 'bg-gold/10 border-gold/40'
                      }`}
                    >
                      {/* Top Bar: ID, Brand, AddedBy, Status */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-mono font-bold bg-sand px-2 py-0.5 rounded text-white text-[10px]">
                            {b.id}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            isHibachi
                              ? 'bg-red-500/20 text-red-400 border-red-500/40'
                              : 'bg-terracotta/20 text-terracotta border-terracotta/40'
                          }`}>
                            {isHibachi ? '🔥 Hibachi' : '🌮 Oaxacan'}
                          </span>
                          {b.eventType && (
                            <span className="text-[10px] bg-sand/50 text-charcoal px-2 py-0.5 rounded-full border border-sand-dark/30">
                              {b.eventType}
                            </span>
                          )}
                          {b.addedBy && (
                            <span className="text-[9px] font-mono text-charcoal-light flex items-center gap-0.5">
                              <User className="w-2.5 h-2.5 text-gold" />
                              {b.addedBy}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          {/* Deposit Status Pill with interactive quick switcher */}
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] uppercase font-bold text-charcoal-light">Deposit:</span>
                            <select
                              value={depStatus}
                              onChange={(e) => handleUpdateDepositStatus(b.id, e.target.value as 'paid' | 'pending' | 'none')}
                              className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md border cursor-pointer focus:outline-none ${
                                depStatus === 'paid'
                                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                                  : depStatus === 'pending'
                                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                                  : 'bg-gray-500/20 border-gray-500/40 text-charcoal-light'
                              }`}
                            >
                              <option value="paid" className="bg-cream text-charcoal">Paid</option>
                              <option value="pending" className="bg-cream text-charcoal">Pending</option>
                              <option value="none" className="bg-cream text-charcoal">None</option>
                            </select>
                          </div>

                          <span className={`font-mono text-[9px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                            b.status === 'approved'
                              ? 'bg-cactus/20 border-cactus/40 text-cactus-light'
                              : b.status === 'canceled'
                              ? 'bg-chili/20 border-chili/40 text-chili'
                              : 'bg-gold/20 border-gold/40 text-gold'
                          }`}>
                            {b.status || 'pending'}
                          </span>
                        </div>
                      </div>

                      {/* Detail Info Grid */}
                      <div className="grid grid-cols-2 gap-1.5 text-charcoal-light p-2.5 bg-cream rounded-lg border border-sand-dark/40">
                        <p><strong>Client:</strong> <span className="text-white font-medium">{b.customerName}</span></p>
                        <p><strong>Phone:</strong> {b.phone || b.customerPhone}</p>
                        <p><strong>Time:</strong> <span className="text-terracotta font-semibold">{format12h(b.time || b.eventStartTime)} {b.eventEndTime ? `– ${format12h(b.eventEndTime)}` : ''}</span></p>
                        <p><strong>Guests:</strong> {b.guestCount} guests</p>
                        {b.eventAddress && <p className="col-span-2"><strong>Location:</strong> {b.eventAddress}</p>}
                        {(b.notes || b.specialRequests) && (
                          <p className="col-span-2 text-[11px] italic bg-sand/20 p-1.5 rounded border border-sand-dark/20">
                            <strong>Notes:</strong> {b.notes || b.specialRequests}
                          </p>
                        )}
                        {b.totalEstimate !== undefined && (
                          <p className="col-span-2 font-mono font-bold text-charcoal pt-0.5">
                            Estimate: ${b.totalEstimate}
                          </p>
                        )}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center justify-end gap-2 pt-1 border-t border-sand-dark/20">
                        {b.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleDenyBooking(b.id)}
                              className="bg-black/20 hover:bg-black/30 text-charcoal font-semibold text-[10px] px-2 py-1 rounded cursor-pointer transition-all"
                            >
                              Deny / Cancel
                            </button>
                            <button
                              onClick={() => handleApproveBooking(b.id)}
                              className="bg-cactus hover:bg-cactus-dark text-white font-bold text-[10px] px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer transition-all shadow"
                            >
                              <Check className="w-3 h-3" /> Approve
                            </button>
                          </>
                        )}
                        {b.status === 'approved' && (
                          <button
                            onClick={() => handleDenyBooking(b.id)}
                            className="text-chili hover:underline text-[10px] font-semibold cursor-pointer"
                          >
                            Mark as Canceled
                          </button>
                        )}
                        {b.status === 'canceled' && (
                          <button
                            onClick={() => handleApproveBooking(b.id)}
                            className="text-cactus hover:underline text-[10px] font-semibold cursor-pointer"
                          >
                            Re-Approve
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteBooking(b.id)}
                          className="text-chili hover:text-chili-dark p-1 cursor-pointer ml-1"
                          title="Delete Record in Firestore"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* ======================================================== */}
      {/*              MANUAL HOST BOOKING MODAL                    */}
      {/* ======================================================== */}
      {showAddBookingModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-cream border-2 border-gold rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 text-left animate-[fadeIn_0.2s_ease-out]">
            <div className="flex justify-between items-center border-b border-sand-dark pb-3">
              <div>
                <h4 className="font-display text-lg text-gold font-bold flex items-center gap-2">
                  <Plus className="w-5 h-5 text-gold" /> Add Live Firestore Booking
                </h4>
                <p className="text-[10px] text-charcoal-light">Syncs in real time with all team members</p>
              </div>
              <button
                onClick={() => setShowAddBookingModal(false)}
                className="text-charcoal-light hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateManualBooking} className="space-y-3 text-xs">
              {/* Category / Brand Selection */}
              <div>
                <label className="block font-bold text-charcoal-light uppercase text-[10px]">Catering Category *</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => setManualBrand('mexican')}
                    className={`py-2 rounded-xl font-bold border cursor-pointer ${
                      manualBrand === 'mexican'
                        ? 'bg-terracotta text-white border-terracotta'
                        : 'bg-cream-light text-charcoal border-sand-dark'
                    }`}
                  >
                    🌮 Oaxacan Kitchen
                  </button>
                  <button
                    type="button"
                    onClick={() => setManualBrand('hibachi')}
                    className={`py-2 rounded-xl font-bold border cursor-pointer ${
                      manualBrand === 'hibachi'
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-cream-light text-charcoal border-sand-dark'
                    }`}
                  >
                    🔥 Hibachi Grill
                  </button>
                </div>
              </div>

              {/* Customer Name & Phone */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-charcoal-light uppercase text-[10px]">Customer Name *</label>
                  <input
                    type="text"
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    placeholder="e.g. Maria Santos"
                    className="w-full text-xs bg-cream-light text-charcoal border border-sand-dark rounded-xl p-2.5 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-charcoal-light uppercase text-[10px]">Phone *</label>
                  <input
                    type="tel"
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    placeholder="(805) 555-0188"
                    className="w-full text-xs bg-cream-light text-charcoal border border-sand-dark rounded-xl p-2.5 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Event Type & Guest Count */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-charcoal-light uppercase text-[10px]">Event Type</label>
                  <input
                    type="text"
                    value={manualEventType}
                    onChange={(e) => setManualEventType(e.target.value)}
                    placeholder="e.g. Birthday, Wedding, Corporate"
                    className="w-full text-xs bg-cream-light text-charcoal border border-sand-dark rounded-xl p-2.5 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-charcoal-light uppercase text-[10px]">Guest Count</label>
                  <input
                    type="number"
                    value={manualGuestCount === 0 ? '' : manualGuestCount}
                    onChange={(e) => {
                      const val = e.target.value;
                      setManualGuestCount(val === '' ? 0 : (parseInt(val, 10) || 0));
                    }}
                    placeholder="e.g. 50"
                    min={1}
                    className="w-full text-xs bg-cream-light text-charcoal border border-sand-dark rounded-xl p-2.5 focus:outline-none"
                  />
                </div>
              </div>

              {/* Time, Deposit Status & Added By */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-charcoal-light uppercase text-[10px]">Start Time</label>
                  <select
                    value={manualStartTime}
                    onChange={(e) => setManualStartTime(e.target.value)}
                    className="w-full text-xs bg-cream-light text-charcoal border border-sand-dark rounded-xl p-2.5 focus:outline-none font-semibold"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`mstart-${t.value}`} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-charcoal-light uppercase text-[10px]">Deposit Status</label>
                  <select
                    value={manualDepositStatus}
                    onChange={(e) => setManualDepositStatus(e.target.value as 'paid' | 'pending' | 'none')}
                    className="w-full text-xs bg-cream-light text-charcoal border border-sand-dark rounded-xl p-2.5 focus:outline-none font-bold text-emerald-400"
                  >
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                    <option value="none">None</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-charcoal-light uppercase text-[10px]">Added By</label>
                  <input
                    type="text"
                    value={manualAddedBy}
                    onChange={(e) => setManualAddedBy(e.target.value)}
                    placeholder="e.g. Owner, Partner"
                    className="w-full text-xs bg-cream-light text-charcoal border border-sand-dark rounded-xl p-2.5 focus:outline-none"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block font-bold text-charcoal-light uppercase text-[10px]">Notes & Special Requests</label>
                <input
                  type="text"
                  value={manualNotes}
                  onChange={(e) => setManualNotes(e.target.value)}
                  placeholder="e.g. Phone booking, prefers extra chips & salsas"
                  className="w-full text-xs bg-cream-light text-charcoal border border-sand-dark rounded-xl p-2.5 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddBookingModal(false)}
                  className="px-4 py-2 bg-sand text-charcoal-light rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 bg-cactus hover:bg-cactus-dark text-white rounded-xl font-bold cursor-pointer shadow flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Check className="w-4 h-4" />
                  <span>{isSubmitting ? 'Syncing...' : 'Save to Firestore'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
