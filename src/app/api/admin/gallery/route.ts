import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapGallery, MAX_FEATURED_GALLERY, sortFeaturedGalleryItems } from '@/lib/db';

export async function GET() {
  const rows = await prisma.galleryItem.findMany({ orderBy: { createdAt: 'asc' } });
  return NextResponse.json(rows.map(mapGallery));
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    url?: string;
    category?: string;
    title?: string;
    featured?: boolean;
  };

  if (!body.url?.trim() || !body.category?.trim()) {
    return NextResponse.json({ error: 'url and category are required' }, { status: 400 });
  }

  const row = await prisma.galleryItem.create({
    data: {
      url: body.url.trim(),
      category: body.category.trim().toUpperCase(),
      title: body.title?.trim() || '',
      featured: false,
    },
  });

  return NextResponse.json(mapGallery(row));
}

export async function DELETE(request: Request) {
  const body = (await request.json()) as { ids?: string[] };
  const ids = [...new Set((body.ids ?? []).filter(Boolean))];
  if (ids.length === 0) {
    return NextResponse.json({ error: 'ids required' }, { status: 400 });
  }
  await prisma.galleryItem.deleteMany({ where: { id: { in: ids } } });
  return NextResponse.json({ ok: true, count: ids.length });
}

export { MAX_FEATURED_GALLERY, sortFeaturedGalleryItems };
