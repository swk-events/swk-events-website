import { NextResponse } from 'next/server';
import { readDb, writeDb, Banner } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.banners);
}

export async function POST(request: Request) {
  try {
    const db = await readDb();
    const body = await request.json();
    
    // Add banner
    const newBanner: Banner = {
      id: body.id || Date.now().toString(),
      url: body.url,
      title: body.title || 'UNRIVALED ELEGANCE',
      subtitle: body.subtitle || '',
      type: body.type || 'image',
    };
    
    db.banners.push(newBanner);
    await writeDb(db);
    
    return NextResponse.json({ success: true, banner: newBanner });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }
    
    const db = await readDb();
    db.banners = db.banners.filter((b) => b.id !== id);
    await writeDb(db);
    
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
