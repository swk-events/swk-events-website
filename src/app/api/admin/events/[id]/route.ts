import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapEvent } from '@/lib/db';

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(request: Request, context: Ctx) {
  const { id } = await context.params;
  const body = (await request.json()) as {
    title?: string;
    image?: string;
    description?: string;
    scope?: string;
  };

  const row = await prisma.event.update({
    where: { id },
    data: {
      ...(body.title !== undefined ? { title: body.title } : {}),
      ...(body.image !== undefined ? { image: body.image } : {}),
      ...(body.description !== undefined ? { description: body.description } : {}),
      ...(body.scope !== undefined ? { scope: body.scope } : {}),
    },
  });

  return NextResponse.json(mapEvent(row));
}

export async function DELETE(_request: Request, context: Ctx) {
  const { id } = await context.params;
  await prisma.event.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
