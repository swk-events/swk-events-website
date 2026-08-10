import { NextResponse } from 'next/server';
import { prisma, resolveDatabaseUrl } from '@/lib/prisma';

/** Lightweight check that Production can see Neon (no secrets returned). */
export async function GET() {
  const hasUrl = Boolean(resolveDatabaseUrl());
  if (!hasUrl) {
    return NextResponse.json(
      { ok: false, reason: 'missing_database_url' },
      { status: 500 }
    );
  }

  try {
    const [banners, events, gallery, reviews] = await Promise.all([
      prisma.banner.count(),
      prisma.event.count(),
      prisma.galleryItem.count(),
      prisma.review.count(),
    ]);
    return NextResponse.json({
      ok: true,
      counts: { banners, events, gallery, reviews },
    });
  } catch (error) {
    console.error('[db-status]', error);
    return NextResponse.json(
      {
        ok: false,
        reason: 'database_query_failed',
        message: error instanceof Error ? error.message : 'unknown',
      },
      { status: 500 }
    );
  }
}
