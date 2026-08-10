import { prisma } from './prisma';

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

function mapBanner(row: {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  type: string;
  sortOrder: number | null;
  createdAt: Date;
}): Banner {
  return {
    id: row.id,
    url: row.url,
    title: row.title,
    subtitle: row.subtitle,
    type: row.type === 'video' ? 'video' : 'image',
    order: row.sortOrder ?? undefined,
    createdAt: row.createdAt.getTime(),
  };
}

function mapEvent(row: {
  id: string;
  title: string;
  image: string;
  description: string;
  scope: string;
  createdAt: Date;
}): EventOffer {
  return {
    id: row.id,
    title: row.title,
    image: row.image,
    description: row.description,
    scope: row.scope,
    createdAt: row.createdAt.getTime(),
  };
}

function mapGallery(row: {
  id: string;
  url: string;
  category: string;
  title: string;
  featured: boolean;
  featuredOrder: number | null;
  createdAt: Date;
}): GalleryItem {
  return {
    id: row.id,
    url: row.url,
    category: row.category,
    title: row.title,
    featured: row.featured,
    featuredOrder: row.featuredOrder ?? undefined,
    createdAt: row.createdAt.getTime(),
  };
}

function mapReview(row: {
  id: string;
  company: string;
  rating: number;
  text: string;
  approved: boolean;
  createdAt: Date;
}): Review {
  return {
    id: row.id,
    company: row.company,
    rating: row.rating,
    text: row.text,
    approved: row.approved,
    createdAt: row.createdAt.getTime(),
  };
}

function mapInquiry(row: {
  id: string;
  name: string;
  email: string;
  phone: string;
  event: string;
  message: string;
  createdAt: Date;
}): MessageInquiry {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    event: row.event,
    message: row.message,
    date: row.createdAt.toISOString(),
  };
}

export {
  mapBanner,
  mapEvent,
  mapGallery,
  mapReview,
  mapInquiry,
};

/**
 * Reads all public site content from Neon Postgres.
 * Inquiries are admin-only and loaded via the admin API.
 */
export async function readDb(): Promise<Database> {
  const databaseUrl =
    process.env.POSTGRES_PRISMA_URL?.trim() || process.env.DATABASE_URL?.trim();
  if (
    !databaseUrl ||
    databaseUrl.includes('USER:PASSWORD') ||
    databaseUrl.includes('@HOST:') ||
    databaseUrl.includes('@HOST/')
  ) {
    console.error(
      '[db] POSTGRES_PRISMA_URL is missing — pull env from Vercel (Storage → swk-db) or run vercel env pull'
    );
    return EMPTY_DB;
  }

  try {
    const [banners, events, reviews, gallery] = await Promise.all([
      prisma.banner.findMany(),
      prisma.event.findMany(),
      prisma.review.findMany(),
      prisma.galleryItem.findMany(),
    ]);

    const mappedBanners = sortBanners(banners.map(mapBanner));
    const mappedEvents = events.map(mapEvent).sort(byCreatedAtAsc);
    const mappedReviews = reviews.map(mapReview).sort(byCreatedAtAsc);
    const mappedGallery = gallery.map(mapGallery).sort(byCreatedAtAsc);

    return {
      banners: mappedBanners,
      events: mappedEvents,
      reviews: mappedReviews,
      messages: [],
      gallery: mappedGallery,
    };
  } catch (error) {
    console.error('[db] Error reading from MySQL:', error);
    return EMPTY_DB;
  }
}
