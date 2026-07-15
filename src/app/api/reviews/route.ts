import { NextResponse } from 'next/server';
import { readDb, writeDb, Review } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.reviews);
}

export async function POST(request: Request) {
  try {
    const db = await readDb();
    const body = await request.json();
    
    const { id, company, rating, text, approved } = body;
    
    if (!company || !text) {
      return NextResponse.json({ success: false, error: 'Company and review text are required' }, { status: 400 });
    }
    
    let review: Review;
    
    if (id) {
      // Update
      const index = db.reviews.findIndex((r) => r.id === id);
      if (index === -1) {
        return NextResponse.json({ success: false, error: 'Review not found' }, { status: 404 });
      }
      review = {
        ...db.reviews[index],
        company,
        rating: typeof rating === 'number' ? rating : 5,
        text,
        approved: typeof approved === 'boolean' ? approved : db.reviews[index].approved,
      };
      db.reviews[index] = review;
    } else {
      // Create
      review = {
        id: Date.now().toString(),
        company,
        rating: typeof rating === 'number' ? rating : 5,
        text,
        approved: typeof approved === 'boolean' ? approved : true, // Auto-approve added reviews by default
      };
      db.reviews.push(review);
    }
    
    await writeDb(db);
    return NextResponse.json({ success: true, review });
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
    db.reviews = db.reviews.filter((r) => r.id !== id);
    await writeDb(db);
    
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
