import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapReview } from '@/lib/db';

export async function GET() {
  const rows = await prisma.review.findMany({ orderBy: { createdAt: 'asc' } });
  return NextResponse.json(rows.map(mapReview));
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    company?: string;
    rating?: number;
    text?: string;
    approved?: boolean;
  };

  if (!body.company?.trim() || !body.text?.trim()) {
    return NextResponse.json({ error: 'company and text are required' }, { status: 400 });
  }

  const row = await prisma.review.create({
    data: {
      company: body.company.trim(),
      rating: typeof body.rating === 'number' ? body.rating : 5,
      text: body.text.trim(),
      approved: body.approved ?? true,
    },
  });

  return NextResponse.json(mapReview(row));
}
