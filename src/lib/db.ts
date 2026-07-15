import { collection, getDocs } from 'firebase/firestore';
import { getDb, isFirebaseConfigured } from './firebase';

export interface Banner {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  type: 'video' | 'image';
  createdAt?: number;
}

export interface EventOffer {
  id: string;
  title: string;
  image: string;
  description: string;
  scope: string;
  createdAt?: number;
}

export interface Review {
  id: string;
  company: string;
  rating: number;
  text: string;
  approved: boolean;
  createdAt?: number;
}

export interface MessageInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  event: string;
  message: string;
  date: string;
}

export interface Database {
  banners: Banner[];
  events: EventOffer[];
  reviews: Review[];
  messages: MessageInquiry[];
}

const EMPTY_DB: Database = {
  banners: [],
  events: [],
  reviews: [],
  messages: [],
};

function byCreatedAtAsc<T extends { createdAt?: number }>(a: T, b: T) {
  return (a.createdAt ?? 0) - (b.createdAt ?? 0);
}

async function fetchCollection<T>(name: string): Promise<T[]> {
  const db = getDb();
  if (!db) return [];
  const snapshot = await getDocs(collection(db, name));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as T[];
}

/**
 * Reads all public site content from Firestore.
 * Falls back to the legacy local JSON file while Firebase env vars are not configured,
 * so the site keeps working during setup.
 */
export async function readDb(): Promise<Database> {
  if (!isFirebaseConfigured) {
    return readLegacyJsonDb();
  }

  try {
    const [banners, events, reviews, messages] = await Promise.all([
      fetchCollection<Banner>('banners'),
      fetchCollection<EventOffer>('events'),
      fetchCollection<Review>('reviews'),
      fetchCollection<MessageInquiry>('inquiries'),
    ]);

    banners.sort(byCreatedAtAsc);
    events.sort(byCreatedAtAsc);
    reviews.sort(byCreatedAtAsc);
    messages.sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    return { banners, events, reviews, messages };
  } catch (error) {
    console.error('Error reading from Firestore:', error);
    return EMPTY_DB;
  }
}

/** Legacy file-based storage, used only before Firebase is configured. */
async function readLegacyJsonDb(): Promise<Database> {
  try {
    const [{ default: fs }, { default: path }] = await Promise.all([
      import('fs/promises'),
      import('path'),
    ]);
    const filePath = path.join(process.cwd(), 'src/data/db.json');
    const data = await fs.readFile(filePath, 'utf-8');
    console.warn(
      '[db] Firebase is not configured (missing NEXT_PUBLIC_FIREBASE_* env vars) — serving content from src/data/db.json.'
    );
    return JSON.parse(data);
  } catch {
    return EMPTY_DB;
  }
}
