import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapReview } from '@/lib/db';

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(request: Request, context: Ctx) {
  const { id } = await context.params;
  const body = (await request.json()) as {
    company?: string;
    rating?: number;
    text?: string;
    approved?: boolean;
  };

  const row = await prisma.review.update({
    where: { id },
    data: {
      ...(body.company !== undefined ? { company: body.company } : {}),
      ...(body.rating !== undefined ? { rating: body.rating } : {}),
      ...(body.text !== undefined ? { text: body.text } : {}),
      ...(body.approved !== undefined ? { approved: body.approved } : {}),
    },
  });

  return NextResponse.json(mapReview(row));
}

export async function DELETE(_request: Request, context: Ctx) {
  const { id } = await context.params;
  await prisma.review.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

export async function PATCH(request: Request, context: Ctx) {
  const { id } = await context.params;
  const body = (await request.json()) as { approved?: boolean };
  if (typeof body.approved !== 'boolean') {
    return NextResponse.json({ error: 'approved boolean required' }, { status: 400 });
  }
  const row = await prisma.review.update({
    where: { id },
    data: { approved: body.approved },
  });
  return NextResponse.json(mapReview(row));
}
