import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(request: Request) {
  const body = (await request.json()) as { orderedIds?: string[] };
  const orderedIds = body.orderedIds ?? [];

  await Promise.all(
    orderedIds.map((id, index) =>
      prisma.galleryItem.update({
        where: { id },
        data: { featured: true, featuredOrder: index },
      })
    )
  );

  return NextResponse.json({ ok: true });
}
