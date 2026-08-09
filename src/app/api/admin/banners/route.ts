import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapBanner } from '@/lib/db';

export async function GET() {
  const rows = await prisma.banner.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] });
  return NextResponse.json(rows.map(mapBanner));
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    url?: string;
    title?: string;
    subtitle?: string;
    type?: string;
    order?: number;
  };

  if (!body.url?.trim() || !body.title?.trim()) {
    return NextResponse.json({ error: 'url and title are required' }, { status: 400 });
  }

  const count = await prisma.banner.count();
  const row = await prisma.banner.create({
    data: {
      url: body.url.trim(),
      title: body.title.trim(),
      subtitle: body.subtitle?.trim() || '',
      type: body.type === 'video' ? 'video' : 'image',
      sortOrder: typeof body.order === 'number' ? body.order : count,
    },
  });

  return NextResponse.json(mapBanner(row));
}
