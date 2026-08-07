'use client';

/**
 * Client-side Firestore/Storage helpers used by the admin console and public inquiry forms.
 * Server-side reads live in src/lib/db.ts (readDb).
 */

import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  writeBatch,
  deleteField,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getDb, getStorageClient } from './firebase';
import {
  Banner,
  EventOffer,
  Review,
  MessageInquiry,
  GalleryItem,
  sortBanners,
  sortFeaturedGalleryItems,
} from './db';
import { optimizeImageForUpload } from './optimizeImage';

function requireDb() {
  const db = getDb();
  if (!db) {
    throw new Error('Firebase is not configured. Fill in NEXT_PUBLIC_FIREBASE_* in .env.local');
  }
  return db;
}

function byCreatedAtAsc<T extends { createdAt?: number }>(a: T, b: T) {
  return (a.createdAt ?? 0) - (b.createdAt ?? 0);
}

async function listCollection<T>(name: string, requiredField: string): Promise<T[]> {
  const snapshot = await getDocs(collection(requireDb(), name));
  return snapshot.docs
    // The Firebase project is shared with another app; only surface documents
    // that match this site's shape so we never show or delete foreign data.
    .filter((d) => d.data()[requiredField] !== undefined)
    .map((d) => ({ id: d.id, ...d.data() })) as T[];
}

/* ---------- Storage ---------- */

/** Uploads a media file to Firebase Storage and returns its public download URL.
 *  Images are compressed and converted to WebP before upload; videos pass through. */
export async function uploadMedia(
  file: File,
  folder: 'banners' | 'events' | 'gallery'
): Promise<string> {
  const storage = getStorageClient();
  if (!storage) {
    throw new Error('Firebase Storage is not configured.');
  }

  const optimized = await optimizeImageForUpload(file);
  const safeName = optimized.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const fileRef = ref(storage, `${folder}/${Date.now()}-${safeName}`);
  await uploadBytes(fileRef, optimized, { contentType: optimized.type });
  return getDownloadURL(fileRef);
}

/* ---------- Banners ---------- */

export async function listBanners(): Promise<Banner[]> {
  const banners = await listCollection<Banner>('banners', 'url');
  return sortBanners(banners);
}

export async function addBanner(data: Omit<Banner, 'id' | 'createdAt'>): Promise<void> {
  await addDoc(collection(requireDb(), 'banners'), { ...data, createdAt: Date.now() });
}

export async function updateBanner(
  id: string,
  data: Partial<Omit<Banner, 'id' | 'createdAt'>>
): Promise<void> {
  await updateDoc(doc(requireDb(), 'banners', id), { ...data });
}

/** Persist homepage hero order from an ordered list of banner ids. */
export async function reorderBanners(orderedIds: string[]): Promise<void> {
  const db = requireDb();
  await Promise.all(
    orderedIds.map((id, index) => updateDoc(doc(db, 'banners', id), { order: index }))
  );
}

export async function deleteBanner(id: string): Promise<void> {
  await deleteDoc(doc(requireDb(), 'banners', id));
}

/* ---------- Events ---------- */

export async function listEvents(): Promise<EventOffer[]> {
  const events = await listCollection<EventOffer>('events', 'title');
  return events.sort(byCreatedAtAsc);
}

export async function addEvent(data: Omit<EventOffer, 'id' | 'createdAt'>): Promise<void> {
  await addDoc(collection(requireDb(), 'events'), { ...data, createdAt: Date.now() });
}

export async function updateEvent(id: string, data: Omit<EventOffer, 'id' | 'createdAt'>): Promise<void> {
  await updateDoc(doc(requireDb(), 'events', id), { ...data });
}

export async function deleteEvent(id: string): Promise<void> {
  await deleteDoc(doc(requireDb(), 'events', id));
}

/* ---------- Gallery ---------- */

export async function listGallery(): Promise<GalleryItem[]> {
  const items = await listCollection<GalleryItem>('gallery', 'url');
  return items.sort(byCreatedAtAsc);
}

export async function addGalleryItem(
  data: Omit<GalleryItem, 'id' | 'createdAt'>
): Promise<void> {
  await addDoc(collection(requireDb(), 'gallery'), { ...data, createdAt: Date.now() });
}

export async function updateGalleryItem(
  id: string,
  data: Partial<Omit<GalleryItem, 'id' | 'createdAt'>>
): Promise<void> {
  await updateDoc(doc(requireDb(), 'gallery', id), { ...data });
}

export async function setGalleryFeatured(id: string, featured: boolean): Promise<void> {
  if (!featured) {
    await updateDoc(doc(requireDb(), 'gallery', id), {
      featured: false,
      featuredOrder: deleteField(),
    });
    return;
  }

  const featuredItems = sortFeaturedGalleryItems(await listGallery());
  const nextOrder =
    featuredItems.length === 0
      ? 0
      : Math.max(
          ...featuredItems.map((item) =>
            typeof item.featuredOrder === 'number' ? item.featuredOrder : 0
          )
        ) + 1;

  await updateDoc(doc(requireDb(), 'gallery', id), {
    featured: true,
    featuredOrder: nextOrder,
  });
}

/** Persist homepage featured order from an ordered list of gallery ids. */
export async function reorderFeaturedGallery(orderedIds: string[]): Promise<void> {
  const db = requireDb();
  await Promise.all(
    orderedIds.map((id, index) =>
      updateDoc(doc(db, 'gallery', id), { featured: true, featuredOrder: index })
    )
  );
}

export async function deleteGalleryItem(id: string): Promise<void> {
  await deleteDoc(doc(requireDb(), 'gallery', id));
}

/** Delete many gallery docs. Chunks writeBatch (max 500 ops). */
export async function deleteGalleryItems(ids: string[]): Promise<void> {
  const uniqueIds = [...new Set(ids.filter(Boolean))];
  if (uniqueIds.length === 0) return;

  const db = requireDb();
  const CHUNK = 450;
  for (let i = 0; i < uniqueIds.length; i += CHUNK) {
    const chunk = uniqueIds.slice(i, i + CHUNK);
    const batch = writeBatch(db);
    chunk.forEach((id) => batch.delete(doc(db, 'gallery', id)));
    await batch.commit();
  }
}

/* ---------- Reviews ---------- */

export async function listReviews(): Promise<Review[]> {
  const reviews = await listCollection<Review>('reviews', 'company');
  return reviews.sort(byCreatedAtAsc);
}

export async function addReview(data: Omit<Review, 'id' | 'createdAt'>): Promise<void> {
  await addDoc(collection(requireDb(), 'reviews'), { ...data, createdAt: Date.now() });
}

export async function updateReview(
  id: string,
  data: Omit<Review, 'id' | 'createdAt'>
): Promise<void> {
  await updateDoc(doc(requireDb(), 'reviews', id), { ...data });
}

export async function setReviewApproval(id: string, approved: boolean): Promise<void> {
  await updateDoc(doc(requireDb(), 'reviews', id), { approved });
}

export async function deleteReview(id: string): Promise<void> {
  await deleteDoc(doc(requireDb(), 'reviews', id));
}

/* ---------- Inquiries ---------- */

export async function listInquiries(): Promise<MessageInquiry[]> {
  const inquiries = await listCollection<MessageInquiry>('inquiries', 'message');
  return inquiries.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

/** Public: submitted from the contact form and inquiry modal. */
export async function addInquiry(
  data: Omit<MessageInquiry, 'id' | 'date'>
): Promise<void> {
  await addDoc(collection(requireDb(), 'inquiries'), {
    ...data,
    date: new Date().toISOString(),
  });
}

export async function deleteInquiry(id: string): Promise<void> {
  await deleteDoc(doc(requireDb(), 'inquiries', id));
}
