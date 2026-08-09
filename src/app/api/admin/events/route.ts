import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapEvent } from '@/lib/db';

export async function GET() {
  const rows = await prisma.event.findMany({ orderBy: { createdAt: 'asc' } });
  return NextResponse.json(rows.map(mapEvent));
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    title?: string;
    image?: string;
    description?: string;
    scope?: string;
  };

  if (!body.title?.trim() || !body.description?.trim()) {
    return NextResponse.json({ error: 'title and description are required' }, { status: 400 });
  }

  const row = await prisma.event.create({
    data: {
      title: body.title.trim(),
      image:
        body.image?.trim() ||
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
      description: body.description.trim(),
      scope: body.scope?.trim() || '',
    },
  });

  return NextResponse.json(mapEvent(row));
}
