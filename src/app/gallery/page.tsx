import GalleryClient from './GalleryClient';
import { readDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Visual Narratives Gallery | SwK Event Planner Dubai",
  description: "View our portfolio of luxury event productions, table settings, staging designs, and premium floral installations across Dubai.",
};

export default async function GalleryPage() {
  const db = await readDb();
  return <GalleryClient initialItems={db.gallery} />;
}
