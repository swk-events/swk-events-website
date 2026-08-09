import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapGallery, MAX_FEATURED_GALLERY, sortFeaturedGalleryItems } from '@/lib/db';

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(request: Request, context: Ctx) {
  const { id } = await context.params;
  const body = (await request.json()) as {
    url?: string;
    category?: string;
    title?: string;
    featured?: boolean;
    featuredOrder?: number | null;
  };

  const row = await prisma.galleryItem.update({
    where: { id },
    data: {
      ...(body.url !== undefined ? { url: body.url } : {}),
      ...(body.category !== undefined ? { category: body.category } : {}),
      ...(body.title !== undefined ? { title: body.title } : {}),
      ...(body.featured !== undefined ? { featured: body.featured } : {}),
      ...(body.featuredOrder !== undefined ? { featuredOrder: body.featuredOrder } : {}),
    },
  });

  return NextResponse.json(mapGallery(row));
}

export async function DELETE(_request: Request, context: Ctx) {
  const { id } = await context.params;
  await prisma.galleryItem.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

export async function PATCH(request: Request, context: Ctx) {
  const { id } = await context.params;
  const body = (await request.json()) as { featured?: boolean };

  if (typeof body.featured !== 'boolean') {
    return NextResponse.json({ error: 'featured boolean required' }, { status: 400 });
  }

  if (!body.featured) {
    const row = await prisma.galleryItem.update({
      where: { id },
      data: { featured: false, featuredOrder: null },
    });
    return NextResponse.json(mapGallery(row));
  }

  const featured = sortFeaturedGalleryItems(
    (await prisma.galleryItem.findMany()).map(mapGallery)
  );

  if (featured.length >= MAX_FEATURED_GALLERY && !featured.some((f) => f.id === id)) {
    return NextResponse.json(
      { error: `Maximum ${MAX_FEATURED_GALLERY} featured photos allowed.` },
      { status: 400 }
    );
  }

  const nextOrder =
    featured.length === 0
      ? 0
      : Math.max(...featured.map((item) => item.featuredOrder ?? 0)) + 1;

  const row = await prisma.galleryItem.update({
    where: { id },
    data: { featured: true, featuredOrder: nextOrder },
  });

  return NextResponse.json(mapGallery(row));
}
