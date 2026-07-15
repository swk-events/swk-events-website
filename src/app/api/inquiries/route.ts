import { NextResponse } from 'next/server';
import { readDb, writeDb, MessageInquiry } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.messages);
}

export async function POST(request: Request) {
  try {
    const db = await readDb();
    const body = await request.json();
    
    const { name, email, phone, event, message } = body;
    
    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: 'Name, email, and message are required' }, { status: 400 });
    }
    
    const inquiry: MessageInquiry = {
      id: Date.now().toString(),
      name,
      email,
      phone: phone || '',
      event: event || 'General Inquiry',
      message,
      date: new Date().toISOString(),
    };
    
    db.messages.unshift(inquiry); // Add to the top
    await writeDb(db);
    
    return NextResponse.json({ success: true, inquiry });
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
    db.messages = db.messages.filter((m) => m.id !== id);
    await writeDb(db);
    
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
