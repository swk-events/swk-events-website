import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapBanner } from '@/lib/db';

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(request: Request, context: Ctx) {
  const { id } = await context.params;
  const body = (await request.json()) as {
    url?: string;
    title?: string;
    subtitle?: string;
    type?: string;
    order?: number;
  };

  const row = await prisma.banner.update({
    where: { id },
    data: {
      ...(body.url !== undefined ? { url: body.url } : {}),
      ...(body.title !== undefined ? { title: body.title } : {}),
      ...(body.subtitle !== undefined ? { subtitle: body.subtitle } : {}),
      ...(body.type !== undefined ? { type: body.type === 'video' ? 'video' : 'image' } : {}),
      ...(typeof body.order === 'number' ? { sortOrder: body.order } : {}),
    },
  });

  return NextResponse.json(mapBanner(row));
}

export async function DELETE(_request: Request, context: Ctx) {
  const { id } = await context.params;
  await prisma.banner.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
