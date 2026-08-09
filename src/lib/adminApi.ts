'use client';

import type {
  Banner,
  EventOffer,
  GalleryItem,
  MessageInquiry,
  Review,
} from '@/lib/db';
import { optimizeImageForUpload } from '@/lib/optimizeImage';

async function parseJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || `Request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export async function apiLogin(username: string, password: string) {
  return parseJson<{ ok: boolean }>(
    await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
  );
}

export async function apiLogout() {
  await fetch('/api/admin/logout', { method: 'POST' });
}

export async function apiMe() {
  const response = await fetch('/api/admin/me');
  return response.ok;
}

export async function uploadMedia(
  file: File,
  folder: 'banners' | 'events' | 'gallery'
): Promise<string> {
  const optimized = await optimizeImageForUpload(file);
  const form = new FormData();
  form.append('file', optimized);
  form.append('folder', folder);
  const data = await parseJson<{ url: string }>(
    await fetch('/api/admin/upload', { method: 'POST', body: form })
  );
  return data.url;
}

export async function listBanners() {
  return parseJson<Banner[]>(await fetch('/api/admin/banners'));
}

export async function addBanner(data: Omit<Banner, 'id' | 'createdAt'>) {
  return parseJson<Banner>(
    await fetch('/api/admin/banners', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  );
}

export async function updateBanner(id: string, data: Partial<Omit<Banner, 'id' | 'createdAt'>>) {
  return parseJson<Banner>(
    await fetch(`/api/admin/banners/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  );
}

export async function deleteBanner(id: string) {
  await parseJson(await fetch(`/api/admin/banners/${id}`, { method: 'DELETE' }));
}

export async function reorderBanners(orderedIds: string[]) {
  await parseJson(
    await fetch('/api/admin/banners/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderedIds }),
    })
  );
}

export async function listEvents() {
  return parseJson<EventOffer[]>(await fetch('/api/admin/events'));
}

export async function addEvent(data: Omit<EventOffer, 'id' | 'createdAt'>) {
  return parseJson<EventOffer>(
    await fetch('/api/admin/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  );
}

export async function updateEvent(id: string, data: Partial<Omit<EventOffer, 'id' | 'createdAt'>>) {
  return parseJson<EventOffer>(
    await fetch(`/api/admin/events/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  );
}

export async function deleteEvent(id: string) {
  await parseJson(await fetch(`/api/admin/events/${id}`, { method: 'DELETE' }));
}

export async function listGallery() {
  return parseJson<GalleryItem[]>(await fetch('/api/admin/gallery'));
}

export async function addGalleryItem(
  data: Omit<GalleryItem, 'id' | 'createdAt'>
) {
  return parseJson<GalleryItem>(
    await fetch('/api/admin/gallery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  );
}

export async function updateGalleryItem(
  id: string,
  data: Partial<Omit<GalleryItem, 'id' | 'createdAt'>>
) {
  return parseJson<GalleryItem>(
    await fetch(`/api/admin/gallery/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  );
}

export async function deleteGalleryItem(id: string) {
  await parseJson(await fetch(`/api/admin/gallery/${id}`, { method: 'DELETE' }));
}

export async function deleteGalleryItems(ids: string[]) {
  await parseJson(
    await fetch('/api/admin/gallery', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids }),
    })
  );
}

export async function setGalleryFeatured(id: string, featured: boolean) {
  return parseJson<GalleryItem>(
    await fetch(`/api/admin/gallery/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ featured }),
    })
  );
}

export async function reorderFeaturedGallery(orderedIds: string[]) {
  await parseJson(
    await fetch('/api/admin/gallery/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderedIds }),
    })
  );
}

export async function listReviews() {
  return parseJson<Review[]>(await fetch('/api/admin/reviews'));
}

export async function addReview(data: Omit<Review, 'id' | 'createdAt'>) {
  return parseJson<Review>(
    await fetch('/api/admin/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  );
}

export async function updateReview(id: string, data: Partial<Omit<Review, 'id' | 'createdAt'>>) {
  return parseJson<Review>(
    await fetch(`/api/admin/reviews/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  );
}

export async function setReviewApproval(id: string, approved: boolean) {
  return parseJson<Review>(
    await fetch(`/api/admin/reviews/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approved }),
    })
  );
}

export async function deleteReview(id: string) {
  await parseJson(await fetch(`/api/admin/reviews/${id}`, { method: 'DELETE' }));
}

export async function listInquiries() {
  return parseJson<MessageInquiry[]>(await fetch('/api/admin/inquiries'));
}

export async function deleteInquiry(id: string) {
  await parseJson(await fetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' }));
}
