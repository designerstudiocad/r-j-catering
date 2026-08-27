export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'mains' | 'accompaniments' | 'beverages';
  ingredients?: string[];
  tags?: string[];
  image?: string;
  customImage?: string;
  brand?: 'mexican' | 'hibachi';
}

export interface EventType {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlightText: string;
  image?: string;
  brand?: 'mexican' | 'hibachi';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  text: string;
  rating: number;
  date: string;
  brand?: 'mexican' | 'hibachi';
}

export interface InquiryForm {
  name: string;
  phone: string;
  email: string;
  instagram?: string;
  eventType: string;
  guestCount: number;
  eventDate: string;
  message: string;
}

export interface SavedInquiry extends InquiryForm {
  id: string;
  submittedAt: string;
  status: 'pending' | 'reviewed' | 'confirmed';
}

export interface InstagramPost {
  id: string;
  aspectText: string;
  imageDescription: string;
  date: string;
  link: string;
  image?: string;
}

export interface BlockedSlot {
  id?: string;
  date: string;
  time: string; // Start time e.g. '14:00'
  endTime?: string; // Optional End time e.g. '18:00' for range blocking
  reason?: string;
  brand?: 'mexican' | 'hibachi' | 'all';
}

export interface CustomCateringBooking {
  id: string;
  customerName: string;
  customerPhone?: string;
  phone?: string; // Firestore field
  customerEmail?: string;
  customerInstagram?: string;
  instagram?: string; // Firestore field
  eventDate?: string;
  date?: string; // Firestore field (YYYY-MM-DD)
  eventStartTime?: string;
  time?: string; // Firestore field (e.g. 17:00)
  eventEndTime?: string;
  eventAddress?: string;
  guestCount: number;
  baseStyle?: 'tacos-only' | 'tacos-rice-beans-aguas' | string;
  selectedMeats?: string[];
  selectedAguas?: string[];
  serviceType?: 'delivery' | 'pickup' | 'live-chef';
  specialRequests?: string;
  notes?: string; // Firestore field
  totalEstimate?: number;
  status?: 'pending' | 'approved' | 'canceled';
  submittedAt?: string;
  brand?: 'mexican' | 'hibachi';
  category?: 'hibachi' | 'oaxacan' | 'mexican'; // Firestore field
  eventType?: string; // Firestore field
  depositStatus?: 'paid' | 'pending' | 'none'; // Firestore field
  addedBy?: string; // Firestore field
  createdAt?: number;
  updatedAt?: number;
}

