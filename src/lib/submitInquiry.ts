'use client';

import { addInquiry } from '@/lib/firestore';
import { sendInquiryEmail, type InquiryEmailPayload } from '@/lib/emailjs';

/**
 * Saves the inquiry to Firestore, then notifies via EmailJS.
 * DB save is required; email is best-effort if EmailJS env is configured.
 */
export async function submitInquiry(
  data: InquiryEmailPayload
): Promise<void> {
  const payload = {
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone?.trim() || '',
    event: data.event.trim() || 'General Inquiry',
    message: data.message.trim(),
  };

  await addInquiry(payload);

  try {
    await sendInquiryEmail({ ...payload, source: data.source });
  } catch (error) {
    console.error('[EmailJS] Failed to send inquiry email:', error);
    // Inquiry is already saved — do not fail the form for notification issues.
  }
}
