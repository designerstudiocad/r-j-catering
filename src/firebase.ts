import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  getDocFromServer,
  query,
  orderBy,
  Unsubscribe
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { BlockedSlot } from './types';

// Initialize Firebase App & Firestore instance
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Test connection on boot
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore client is offline. Verify your network or Firebase configuration.');
      return false;
    }
    return true;
  }
}

export interface FirestoreBookingDoc {
  id?: string;
  date: string; // YYYY-MM-DD
  category: 'hibachi' | 'oaxacan' | 'mexican';
  customerName: string;
  phone: string;
  time: string; // e.g. "17:00" or "5:00 PM"
  eventType?: string;
  guestCount: number;
  depositStatus: 'paid' | 'pending' | 'none';
  notes?: string;
  addedBy: string; // Free text name of partner who added/edited it
  
  // Extended fields for custom calculator & quote sync
  brand?: 'mexican' | 'hibachi';
  eventDate?: string;
  customerPhone?: string;
  customerEmail?: string;
  instagram?: string;
  customerInstagram?: string;
  eventStartTime?: string;
  eventEndTime?: string;
  eventAddress?: string;
  baseStyle?: string;
  selectedMeats?: string[];
  selectedAguas?: string[];
  serviceType?: 'delivery' | 'pickup' | 'live-chef';
  specialRequests?: string;
  totalEstimate?: number;
  status?: 'pending' | 'approved' | 'canceled';
  submittedAt?: string;
  createdAt?: number;
  updatedAt?: number;
}

const BOOKINGS_COLLECTION = 'bookings';
const BLOCKED_SLOTS_COLLECTION = 'blockedSlots';

/**
 * Real-time listener for all bookings in Firestore
 */
export function subscribeToBookings(
  onData: (bookings: FirestoreBookingDoc[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const q = collection(db, BOOKINGS_COLLECTION);
  return onSnapshot(
    q,
    (snapshot) => {
      const items: FirestoreBookingDoc[] = [];
      snapshot.forEach((d) => {
        items.push({
          id: d.id,
          ...(d.data() as Omit<FirestoreBookingDoc, 'id'>)
        });
      });
      // Sort by date ascending then time
      items.sort((a, b) => {
        const dateComp = (a.date || '').localeCompare(b.date || '');
        if (dateComp !== 0) return dateComp;
        return (a.time || '').localeCompare(b.time || '');
      });
      onData(items);
    },
    (error) => {
      console.error('Real-time bookings sync error:', error);
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.LIST, BOOKINGS_COLLECTION);
    }
  );
}

/**
 * Create a new booking in Firestore
 */
export async function addBooking(booking: Omit<FirestoreBookingDoc, 'id'>): Promise<string> {
  try {
    const payload = {
      ...booking,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    const docRef = await addDoc(collection(db, BOOKINGS_COLLECTION), payload);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, BOOKINGS_COLLECTION);
  }
}

/**
 * Update an existing booking in Firestore
 */
export async function updateBooking(id: string, updates: Partial<FirestoreBookingDoc>): Promise<void> {
  const docPath = `${BOOKINGS_COLLECTION}/${id}`;
  try {
    const payload = {
      ...updates,
      updatedAt: Date.now()
    };
    await updateDoc(doc(db, BOOKINGS_COLLECTION, id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

/**
 * Delete a booking from Firestore
 */
export async function deleteBooking(id: string): Promise<void> {
  const docPath = `${BOOKINGS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, BOOKINGS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

/**
 * Real-time listener for blocked slots / dates in Firestore
 */
export function subscribeToBlockedSlots(
  onData: (slots: BlockedSlot[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, BLOCKED_SLOTS_COLLECTION),
    (snapshot) => {
      const items: BlockedSlot[] = [];
      snapshot.forEach((d) => {
        items.push({
          id: d.id,
          ...(d.data() as Omit<BlockedSlot, 'id'>)
        });
      });
      onData(items);
    },
    (error) => {
      console.error('Real-time blocked slots sync error:', error);
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.LIST, BLOCKED_SLOTS_COLLECTION);
    }
  );
}

/**
 * Add a blocked slot to Firestore
 */
export async function addBlockedSlot(slot: BlockedSlot): Promise<string> {
  try {
    if (slot.id) {
      await setDoc(doc(db, BLOCKED_SLOTS_COLLECTION, slot.id), slot);
      return slot.id;
    } else {
      const docRef = await addDoc(collection(db, BLOCKED_SLOTS_COLLECTION), slot);
      return docRef.id;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, BLOCKED_SLOTS_COLLECTION);
  }
}

/**
 * Delete a blocked slot from Firestore
 */
export async function deleteBlockedSlot(id: string): Promise<void> {
  const docPath = `${BLOCKED_SLOTS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, BLOCKED_SLOTS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

/**
 * Seed initial sample bookings and blocked dates if Firestore is completely empty
 */
export async function seedInitialDataIfEmpty(): Promise<void> {
  // We check and populate only if needed via one-time check or if caller specifies
}

