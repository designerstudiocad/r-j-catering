import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  Trash2,
  Check,
  X,
  Phone,
  Mail,
  MapPin,
  Users,
  DollarSign,
  Search,
  Copy,
  ExternalLink,
  Sparkles,
  Instagram,
  Utensils,
  ArrowRight,
  Lock,
  Unlock,
  KeyRound,
  Eye,
  EyeOff,
  LogOut,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Flame,
  Filter,
  RefreshCw
} from 'lucide-react';
import { CustomCateringBooking } from '../types';
import {
  subscribeToBookings,
  updateBooking,
  deleteBooking,
  FirestoreBookingDoc
} from '../firebase';
import { format12h } from './HostCalendar';

const OWNER_CONSOLE_PASSWORD = 'Cjs1729!';
const AUTH_STORAGE_KEY = 'rj_owner_authenticated';

interface OwnerConsoleProps {
  onBackToSite?: () => void;
}

export default function OwnerConsole({ onBackToSite }: OwnerConsoleProps) {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Data state
  const [bookings, setBookings] = useState<CustomCateringBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'deposit_paid' | 'canceled'>('all');
  const [brandFilter, setBrandFilter] = useState<'all' | 'mexican' | 'hibachi'>('all');

  // Real-time Firestore Subscription
  useEffect(() => {
    if (!isAuthenticated) return;

    setIsLoading(true);
    const unsubscribe = subscribeToBookings(
      (data) => {
        setBookings(data as CustomCateringBooking[]);
        setIsLoading(false);
      },
      (error) => {
        console.error('Error fetching bookings:', error);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [isAuthenticated]);

  // Handle Password Submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === OWNER_CONSOLE_PASSWORD) {
      setIsAuthenticated(true);
      setAuthError('');
      try {
        sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
      } catch (err) {
        console.error('Session storage error:', err);
      }
    } else {
      setAuthError('Incorrect password. Please verify and try again.');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
    try {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (err) {
      console.error(err);
    }
  };

  // Quick Status Updates
  const handleUpdateStatus = async (
    bookingId: string,
    newStatus: 'pending' | 'approved' | 'canceled',
    depositStatus?: 'paid' | 'pending' | 'none'
  ) => {
    try {
      const updates: Partial<FirestoreBookingDoc> = { status: newStatus };
      if (depositStatus) {
        updates.depositStatus = depositStatus;
      }
      await updateBooking(bookingId, updates);
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  // Delete Booking
  const handleDeleteBooking = async (bookingId: string, customerName: string) => {
    const confirm = window.confirm(`Are you sure you want to permanently delete the request for "${customerName}"?`);
    if (!confirm) return;

    try {
      await deleteBooking(bookingId);
    } catch (err) {
      console.error('Failed to delete booking:', err);
    }
  };

  // Copy structured summary to clipboard
  const handleCopySummary = (booking: CustomCateringBooking) => {
    const cuisine = booking.brand === 'hibachi' || booking.category === 'hibachi' ? 'Hibachi Live Show' : 'Oaxacan Mexican Catering';
    const date = booking.date || booking.eventDate || 'Date TBD';
    const time = `${format12h(booking.time || booking.eventStartTime)} - ${format12h(booking.eventEndTime) || 'End'}`;
    const guests = `${booking.guestCount} Guests`;
    const phone = booking.customerPhone || booking.phone || 'N/A';
    const email = booking.customerEmail || 'N/A';
    const instagram = booking.customerInstagram || booking.instagram || 'N/A';
    const address = booking.eventAddress || 'N/A';
    const meats = booking.selectedMeats && booking.selectedMeats.length > 0 ? booking.selectedMeats.join(', ') : 'Standard package selection';
    const drinks = booking.selectedAguas && booking.selectedAguas.length > 0 ? booking.selectedAguas.join(', ') : 'None / Not included';
    const total = booking.totalEstimate ? `$${booking.totalEstimate}` : 'Custom Quote';
    const notes = booking.notes || booking.specialRequests || 'None';

    const text = `📋 RJ CATERING EVENT REQUEST SUMMARY
----------------------------------------
👤 Client: ${booking.customerName}
📞 Phone: ${phone}
✉️ Email: ${email}
📷 Instagram: ${instagram}
🍽️ Service: ${cuisine}
📅 Date: ${date}
⏰ Time: ${time}
👥 Guests: ${guests}
📍 Location: ${address}
🥩 Meats/Proteins: ${meats}
🥤 Drinks/Aguas: ${drinks}
💰 Estimate: ${total}
📝 Special Notes: ${notes}
Status: ${(booking.status || 'Pending').toUpperCase()}`;

    navigator.clipboard.writeText(text);
    setCopiedId(booking.id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  // Filter Bookings
  const filteredBookings = bookings.filter((b) => {
    // Brand filter
    if (brandFilter === 'mexican' && (b.brand === 'hibachi' || b.category === 'hibachi')) return false;
    if (brandFilter === 'hibachi' && b.brand !== 'hibachi' && b.category !== 'hibachi') return false;

    // Status filter
    if (statusFilter === 'pending' && b.status !== 'pending' && b.status !== undefined) return false;
    if (statusFilter === 'approved' && b.status !== 'approved') return false;
    if (statusFilter === 'deposit_paid' && b.depositStatus !== 'paid') return false;
    if (statusFilter === 'canceled' && b.status !== 'canceled') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const name = (b.customerName || '').toLowerCase();
      const phone = (b.customerPhone || b.phone || '').toLowerCase();
      const email = (b.customerEmail || '').toLowerCase();
      const ig = (b.customerInstagram || b.instagram || '').toLowerCase();
      const date = (b.date || b.eventDate || '').toLowerCase();
      const address = (b.eventAddress || '').toLowerCase();
      const notes = (b.notes || b.specialRequests || '').toLowerCase();

      return (
        name.includes(q) ||
        phone.includes(q) ||
        email.includes(q) ||
        ig.includes(q) ||
        date.includes(q) ||
        address.includes(q) ||
        notes.includes(q)
      );
    }

    return true;
  });

  // Calculate quick stats
  const totalCount = bookings.length;
  const pendingCount = bookings.filter((b) => !b.status || b.status === 'pending').length;
  const approvedCount = bookings.filter((b) => b.status === 'approved').length;
  const depositPaidCount = bookings.filter((b) => b.depositStatus === 'paid').length;

  // -------------------------------------------------------------
  // PASSWORD LOGIN SCREEN (If not authenticated)
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-stone-900 flex flex-col justify-center items-center px-4 py-12 text-stone-100 selection:bg-amber-500 selection:text-black">
        <div className="w-full max-w-md bg-stone-800/90 border border-stone-700 rounded-3xl p-8 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 shadow-inner">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-stone-100 tracking-tight">
              Owner Portal
            </h1>
            <p className="text-stone-400 text-sm mt-2">
              Enter your master password to access customer quote & date requests.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-mono uppercase font-bold tracking-wider text-stone-400 mb-2">
                Console Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setAuthError('');
                  }}
                  placeholder="Enter password..."
                  autoFocus
                  className="w-full bg-stone-900/90 border border-stone-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-stone-100 rounded-xl px-4 py-3.5 text-base font-mono pr-12 outline-none transition-all placeholder:text-stone-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 transition-colors p-1"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {authError && (
                <div className="flex items-center gap-1.5 mt-2 text-rose-400 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg hover:shadow-amber-500/20 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Unlock className="w-5 h-5" />
              <span>Unlock Console</span>
            </button>
          </form>

          {onBackToSite && (
            <div className="mt-8 pt-6 border-t border-stone-700/60 text-center">
              <button
                onClick={onBackToSite}
                className="text-stone-400 hover:text-stone-200 text-xs font-mono tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                <span>Return to RJ Catering Website</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // MAIN QUOTE & DATE REQUESTS CONSOLE
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans pb-24 selection:bg-amber-500 selection:text-black">
      {/* Top Sticky Navigation Bar */}
      <header className="sticky top-0 z-30 bg-stone-900/95 backdrop-blur-md border-b border-stone-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-black text-lg sm:text-xl text-stone-100 tracking-tight leading-none">
                  Customer Requests Hub
                </h1>
                <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                  {totalCount} Total
                </span>
              </div>
              <p className="text-stone-400 text-xs mt-0.5">
                All client date, quote, & catering inquiries in one place
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {onBackToSite && (
              <button
                onClick={onBackToSite}
                className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                <span>View Website</span>
              </button>
            )}

            <button
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Lock & Exit Console"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Filter & Search Bar */}
        <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-4 mb-6 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by client name, phone, email, Instagram, date, or notes..."
                className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-stone-100 text-sm rounded-xl pl-9 pr-8 py-2.5 outline-none placeholder:text-stone-600"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Cuisine Filter */}
            <div className="flex items-center bg-stone-950 p-1 rounded-xl border border-stone-800 self-start md:self-auto">
              <button
                onClick={() => setBrandFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  brandFilter === 'all' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                All Menus
              </button>
              <button
                onClick={() => setBrandFilter('mexican')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  brandFilter === 'mexican' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                🌮 Mexican
              </button>
              <button
                onClick={() => setBrandFilter('hibachi')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  brandFilter === 'hibachi' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                🔥 Hibachi
              </button>
            </div>
          </div>

          {/* Status Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-800/80">
            <span className="text-[11px] font-mono uppercase font-bold text-stone-500 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" />
              <span>Status:</span>
            </span>

            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 border ${
                statusFilter === 'all'
                  ? 'bg-stone-800 text-stone-100 border-stone-700 font-bold'
                  : 'bg-stone-950/60 text-stone-400 border-stone-850 hover:bg-stone-900'
              }`}
            >
              <span>All Requests</span>
              <span className="text-[10px] bg-stone-800 px-1.5 py-0.2 rounded-full text-stone-400 font-mono">
                {totalCount}
              </span>
            </button>

            <button
              onClick={() => setStatusFilter('pending')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 border ${
                statusFilter === 'pending'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-stone-950/60 text-stone-400 border-stone-850 hover:bg-stone-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
              <span>Pending Review</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded-full font-mono">
                {pendingCount}
              </span>
            </button>

            <button
              onClick={() => setStatusFilter('approved')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 border ${
                statusFilter === 'approved'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                  : 'bg-stone-950/60 text-stone-400 border-stone-850 hover:bg-stone-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
              <span>Approved / Confirmed</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded-full font-mono">
                {approvedCount}
              </span>
            </button>

            <button
              onClick={() => setStatusFilter('deposit_paid')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 border ${
                statusFilter === 'deposit_paid'
                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 font-bold'
                  : 'bg-stone-950/60 text-stone-400 border-stone-850 hover:bg-stone-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block"></span>
              <span>Deposit Paid</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.2 rounded-full font-mono">
                {depositPaidCount}
              </span>
            </button>
          </div>
        </div>

        {/* Requests Feed */}
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-stone-400">
            <RefreshCw className="w-8 h-8 animate-spin text-amber-500 mb-3" />
            <p className="text-sm font-mono">Loading requests from Firestore database...</p>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-12 text-center max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center text-stone-500 mx-auto mb-3">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-stone-200">No requests found</h3>
            <p className="text-stone-400 text-xs mt-1">
              {searchQuery
                ? `No booking or quote requests matching "${searchQuery}".`
                : 'No client requests currently match the selected filter.'}
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-400 text-xs font-bold transition-colors cursor-pointer"
              >
                Clear Search Query
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((booking) => {
              const isHibachi = booking.brand === 'hibachi' || booking.category === 'hibachi';
              const eventDateStr = booking.date || booking.eventDate || 'Date Not Specified';
              const startTimeStr = booking.time || booking.eventStartTime || '';
              const endTimeStr = booking.eventEndTime || '';
              const phone = booking.customerPhone || booking.phone || '';
              const email = booking.customerEmail || '';
              const ig = booking.customerInstagram || booking.instagram || '';
              const address = booking.eventAddress || '';
              const notes = booking.notes || booking.specialRequests || '';
              const meats = booking.selectedMeats || [];
              const aguas = booking.selectedAguas || [];
              const status = booking.status || 'pending';
              const isDepositPaid = booking.depositStatus === 'paid';

              return (
                <div
                  key={booking.id}
                  className="bg-stone-900 border border-stone-800 hover:border-stone-700/80 rounded-3xl p-5 sm:p-7 shadow-xl transition-all text-left"
                >
                  {/* Card Header: Client Name, Cuisine, Status Badge, Estimated Total */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-stone-800/80">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display font-black text-xl sm:text-2xl text-stone-100 tracking-tight">
                          {booking.customerName || 'Anonymous Guest'}
                        </h2>

                        <span
                          className={`text-[10px] font-mono uppercase font-black px-2.5 py-0.5 rounded-full border ${
                            isHibachi
                              ? 'bg-red-500/10 text-red-400 border-red-500/30'
                              : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          }`}
                        >
                          {isHibachi ? '🔥 Hibachi Live Show' : '🌮 Oaxacan Mexican Catering'}
                        </span>

                        {booking.serviceType && (
                          <span className="text-[10px] font-mono uppercase font-bold text-stone-400 bg-stone-800/80 px-2 py-0.5 rounded-md">
                            {booking.serviceType}
                          </span>
                        )}
                      </div>

                      {booking.submittedAt && (
                        <p className="text-[11px] font-mono text-stone-500 mt-1">
                          Submitted on: {booking.submittedAt}
                        </p>
                      )}
                    </div>

                    {/* Status & Price Header Tags */}
                    <div className="flex flex-wrap items-center gap-2">
                      {booking.totalEstimate ? (
                        <div className="bg-stone-950 border border-stone-800 px-3 py-1.5 rounded-xl text-right">
                          <span className="block text-[9px] font-mono uppercase text-stone-500 font-bold leading-none">
                            Calculated Quote
                          </span>
                          <span className="text-base font-display font-black text-emerald-400 leading-tight">
                            ${booking.totalEstimate}
                          </span>
                        </div>
                      ) : null}

                      {/* Status Pill */}
                      <span
                        className={`text-xs font-mono font-bold uppercase px-3 py-1.5 rounded-xl border flex items-center gap-1.5 ${
                          status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : status === 'canceled'
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            status === 'approved'
                              ? 'bg-emerald-400'
                              : status === 'canceled'
                              ? 'bg-rose-400'
                              : 'bg-amber-400'
                          }`}
                        />
                        <span>{status === 'approved' ? 'Approved / Confirmed' : status === 'canceled' ? 'Canceled' : 'Pending Review'}</span>
                      </span>

                      {isDepositPaid && (
                        <span className="text-xs font-mono font-bold uppercase px-2.5 py-1.5 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-500/40 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                          <span>Deposit Paid</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Core Event Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-b border-stone-800/80">
                    {/* 1. Date & Time */}
                    <div className="bg-stone-950/70 border border-stone-850 p-3.5 rounded-2xl">
                      <div className="flex items-center gap-1.5 text-stone-500 text-[10px] font-mono uppercase font-bold mb-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-400" />
                        <span>Event Date & Time</span>
                      </div>
                      <p className="text-sm font-bold text-stone-100">
                        {eventDateStr}
                      </p>
                      <p className="text-xs font-mono text-stone-400 mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-stone-500" />
                        <span>
                          {startTimeStr ? format12h(startTimeStr) : 'Time TBD'}
                          {endTimeStr ? ` - ${format12h(endTimeStr)}` : ''}
                        </span>
                      </p>
                    </div>

                    {/* 2. Guest Count & Style */}
                    <div className="bg-stone-950/70 border border-stone-850 p-3.5 rounded-2xl">
                      <div className="flex items-center gap-1.5 text-stone-500 text-[10px] font-mono uppercase font-bold mb-1">
                        <Users className="w-3.5 h-3.5 text-amber-400" />
                        <span>Guest Count & Style</span>
                      </div>
                      <p className="text-sm font-bold text-stone-100">
                        {booking.guestCount || 30} Guests
                      </p>
                      <p className="text-xs text-stone-400 mt-0.5 truncate" title={booking.baseStyle || 'Standard Package'}>
                        {booking.baseStyle === 'tacos-only'
                          ? 'Tacos Only (3 Meats)'
                          : booking.baseStyle === 'tacos-rice-beans-aguas'
                          ? 'Tacos, Rice, Beans & Aguas'
                          : booking.baseStyle || 'Full Catering Package'}
                      </p>
                    </div>

                    {/* 3. Event Location / Address */}
                    <div className="bg-stone-950/70 border border-stone-850 p-3.5 rounded-2xl">
                      <div className="flex items-center gap-1.5 text-stone-500 text-[10px] font-mono uppercase font-bold mb-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>Event Location / Address</span>
                      </div>
                      {address ? (
                        <div>
                          <p className="text-xs font-medium text-stone-200 leading-snug line-clamp-2">
                            {address}
                          </p>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-amber-400 hover:text-amber-300 mt-1"
                          >
                            <span>Open Map</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>
                      ) : (
                        <p className="text-xs italic text-stone-500">No address provided</p>
                      )}
                    </div>

                    {/* 4. Client Direct Contacts */}
                    <div className="bg-stone-950/70 border border-stone-850 p-3.5 rounded-2xl">
                      <div className="flex items-center gap-1.5 text-stone-500 text-[10px] font-mono uppercase font-bold mb-1">
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        <span>Client Contacts</span>
                      </div>
                      <div className="space-y-1 text-xs">
                        {phone ? (
                          <div className="flex items-center gap-2">
                            <a
                              href={`tel:${phone}`}
                              className="font-mono font-bold text-stone-200 hover:text-amber-400 transition-colors"
                            >
                              📞 {phone}
                            </a>
                            <a
                              href={`sms:${phone}`}
                              className="text-[10px] font-mono bg-stone-800 hover:bg-stone-700 text-stone-300 px-1.5 py-0.5 rounded"
                            >
                              SMS
                            </a>
                          </div>
                        ) : (
                          <span className="text-stone-600 block">No phone</span>
                        )}

                        {email && (
                          <div>
                            <a
                              href={`mailto:${email}`}
                              className="text-stone-400 hover:text-amber-400 transition-colors truncate block text-[11px]"
                            >
                              ✉️ {email}
                            </a>
                          </div>
                        )}

                        {ig && (
                          <div>
                            <a
                              href={`https://instagram.com/${ig.replace('@', '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-amber-400/90 hover:text-amber-300 font-mono text-[11px] flex items-center gap-1"
                            >
                              <Instagram className="w-3 h-3 text-pink-400" />
                              <span>{ig.startsWith('@') ? ig : `@${ig}`}</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Food Inclusions & Notes Section */}
                  <div className="py-4 space-y-3">
                    {/* Selected Meats / Proteins */}
                    {meats.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-mono uppercase font-bold text-stone-400 mr-1 flex items-center gap-1">
                          <Utensils className="w-3 h-3 text-amber-400" />
                          <span>Selected Meats/Proteins:</span>
                        </span>
                        {meats.map((m) => (
                          <span
                            key={m}
                            className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-stone-800 text-stone-200 border border-stone-700"
                          >
                            🥩 {m}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Selected Aguas Frescas */}
                    {aguas.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-mono uppercase font-bold text-stone-400 mr-1">
                          🥤 Aguas Frescas:
                        </span>
                        {aguas.map((a) => (
                          <span
                            key={a}
                            className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-cactus/10 text-cactus-light border border-cactus/20"
                          >
                            🍹 {a}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Special Requests / Client Notes */}
                    {notes && (
                      <div className="bg-stone-950 border border-amber-500/20 rounded-2xl p-3.5 text-xs text-stone-300">
                        <span className="font-mono uppercase font-bold text-amber-400 text-[10px] block mb-1">
                          📝 Customer Special Requests & Notes:
                        </span>
                        <p className="leading-relaxed whitespace-pre-wrap">{notes}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions Bottom Bar */}
                  <div className="pt-4 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-3">
                    {/* Left: 1-Click Copy Summary */}
                    <button
                      onClick={() => handleCopySummary(booking)}
                      className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      title="Copy full booking details for texting or emailing the client"
                    >
                      {copiedId === booking.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-stone-400" />
                          <span>Copy Request Summary</span>
                        </>
                      )}
                    </button>

                    {/* Right: Status Change Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      {status !== 'approved' && (
                        <button
                          onClick={() => handleUpdateStatus(booking.id, 'approved')}
                          className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve & Confirm</span>
                        </button>
                      )}

                      {!isDepositPaid ? (
                        <button
                          onClick={() => handleUpdateStatus(booking.id, status === 'canceled' ? 'pending' : status, 'paid')}
                          className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <DollarSign className="w-3.5 h-3.5" />
                          <span>Mark Deposit Paid</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUpdateStatus(booking.id, status, 'none')}
                          className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-400 text-xs font-medium transition-colors cursor-pointer"
                        >
                          <span>Unmark Deposit</span>
                        </button>
                      )}

                      {status !== 'canceled' && (
                        <button
                          onClick={() => handleUpdateStatus(booking.id, 'canceled')}
                          className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-rose-300 text-xs font-medium transition-colors cursor-pointer"
                        >
                          <span>Cancel Request</span>
                        </button>
                      )}

                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteBooking(booking.id, booking.customerName)}
                        className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition-colors cursor-pointer ml-1"
                        title="Delete Request"
                        aria-label="Delete Request"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
