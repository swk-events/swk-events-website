import { NextResponse } from 'next/server';
import { readDb, writeDb, EventOffer } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.events);
}

export async function POST(request: Request) {
  try {
    const db = await readDb();
    const body = await request.json();
    
    const { id, title, image, description, scope } = body;
    
    if (!title || !description) {
      return NextResponse.json({ success: false, error: 'Title and description are required' }, { status: 400 });
    }
    
    let event: EventOffer;
    
    if (id) {
      // Update
      const index = db.events.findIndex((e) => e.id === id);
      if (index === -1) {
        return NextResponse.json({ success: false, error: 'Event not found' }, { status: 404 });
      }
      event = {
        ...db.events[index],
        title,
        image: image || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
        description,
        scope: scope || '',
      };
      db.events[index] = event;
    } else {
      // Create
      event = {
        id: Date.now().toString(),
        title,
        image: image || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
        description,
        scope: scope || '',
      };
      db.events.push(event);
    }
    
    await writeDb(db);
    return NextResponse.json({ success: true, event });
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
    db.events = db.events.filter((e) => e.id !== id);
    await writeDb(db);
    
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
