import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendInquiryEmail } from '@/lib/emailjs';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      event?: string;
      message?: string;
      source?: string;
    };

    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const message = body.message?.trim() ?? '';
    const phone = body.phone?.trim() ?? '';
    const event = body.event?.trim() || 'General Inquiry';
    const source = body.source?.trim() || 'Website inquiry';

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    await prisma.inquiry.create({
      data: { name, email, phone, event, message },
    });

    try {
      await sendInquiryEmail({ name, email, phone, event, message, source });
    } catch (error) {
      console.error('[EmailJS] Failed to send inquiry email:', error);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[inquiries]', error);
    return NextResponse.json({ error: 'Unable to save inquiry.' }, { status: 500 });
  }
}
