import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapInquiry } from '@/lib/db';

export async function GET() {
  const rows = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(rows.map(mapInquiry));
}
