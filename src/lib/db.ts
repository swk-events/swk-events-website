import { collection, getDocs } from 'firebase/firestore';
import { getDb, isFirebaseConfigured } from './firebase';

export interface Banner {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  type: 'video' | 'image';
  /** Display order on the homepage hero (lower = earlier). */
  order?: number;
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

export interface GalleryItem {
  id: string;
  url: string;
  category: string;
  title: string;
  featured?: boolean;
  /** Homepage featured order (lower = earlier). Only meaningful when featured. */
  featuredOrder?: number;
  createdAt?: number;
}

export const MAX_FEATURED_GALLERY = 6;

export function sortFeaturedGalleryItems(items: GalleryItem[]): GalleryItem[] {
  return [...items]
    .filter((item) => item.featured)
    .sort((a, b) => {
      const ao = typeof a.featuredOrder === 'number' ? a.featuredOrder : Number.MAX_SAFE_INTEGER;
      const bo = typeof b.featuredOrder === 'number' ? b.featuredOrder : Number.MAX_SAFE_INTEGER;
      if (ao !== bo) return ao - bo;
      return (a.createdAt ?? 0) - (b.createdAt ?? 0);
    });
}

export function getFeaturedGalleryItems(items: GalleryItem[]): GalleryItem[] {
  return sortFeaturedGalleryItems(items).slice(0, MAX_FEATURED_GALLERY);
}

export interface Database {
  banners: Banner[];
  events: EventOffer[];
  reviews: Review[];
  messages: MessageInquiry[];
  gallery: GalleryItem[];
}

const EMPTY_DB: Database = {
  banners: [],
  events: [],
  reviews: [],
  messages: [],
  gallery: [],
};

function byCreatedAtAsc<T extends { createdAt?: number }>(a: T, b: T) {
  return (a.createdAt ?? 0) - (b.createdAt ?? 0);
}

/** Homepage hero order: explicit `order` first, then createdAt for older docs. */
export function sortBanners(banners: Banner[]): Banner[] {
  const hasOrder = banners.some((b) => typeof b.order === 'number');
  return [...banners].sort((a, b) => {
    if (hasOrder) {
      const ao = a.order ?? Number.MAX_SAFE_INTEGER;
      const bo = b.order ?? Number.MAX_SAFE_INTEGER;
      if (ao !== bo) return ao - bo;
    }
    return (a.createdAt ?? 0) - (b.createdAt ?? 0);
  });
}

/** Convert Firestore Timestamps to millis so data can cross the server/client boundary. */
function toPlain(value: unknown): unknown {
  if (value && typeof value === 'object') {
    if (typeof (value as { toMillis?: unknown }).toMillis === 'function') {
      return (value as { toMillis: () => number }).toMillis();
    }
    if (Array.isArray(value)) return value.map(toPlain);
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, toPlain(v)]));
  }
  return value;
}

async function fetchCollection<T>(name: string, requiredField: string): Promise<T[]> {
  const db = getDb();
  if (!db) return [];
  const snapshot = await getDocs(collection(db, name));
  return snapshot.docs
    // The Firebase project is shared with another app; skip documents that
    // don't have this site's shape.
    .filter((d) => d.data()[requiredField] !== undefined)
    .map((d) => ({ id: d.id, ...(toPlain(d.data()) as object) })) as T[];
}

/**
 * Reads all public site content from Firestore.
 * Only the publicly readable collections are fetched here; inquiries are
 * admin-only (protected by security rules) and are loaded client-side in the
 * admin console via listInquiries().
 */
export async function readDb(): Promise<Database> {
  if (!isFirebaseConfigured) {
    console.error('[db] Firebase is not configured — set NEXT_PUBLIC_FIREBASE_* in .env.local');
    return EMPTY_DB;
  }

  try {
    const [banners, events, reviews, gallery] = await Promise.all([
      fetchCollection<Banner>('banners', 'url'),
      fetchCollection<EventOffer>('events', 'title'),
      fetchCollection<Review>('reviews', 'company'),
      fetchCollection<GalleryItem>('gallery', 'url'),
    ]);

    banners.sort(byCreatedAtAsc);
    const sortedBanners = sortBanners(banners);
    events.sort(byCreatedAtAsc);
    reviews.sort(byCreatedAtAsc);
    gallery.sort(byCreatedAtAsc);

    return { banners: sortedBanners, events, reviews, messages: [], gallery };
  } catch (error) {
    console.error('[db] Error reading from Firestore:', error);
    return EMPTY_DB;
  }
}
