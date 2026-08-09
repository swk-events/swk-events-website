'use client';

export type InquiryEmailPayload = {
  name: string;
  email: string;
  phone?: string;
  event: string;
  message: string;
  source?: string;
};

/**
 * Saves the inquiry via API (MySQL + EmailJS on the server).
 */
export async function submitInquiry(data: InquiryEmailPayload): Promise<void> {
  const payload = {
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone?.trim() || '',
    event: data.event.trim() || 'General Inquiry',
    message: data.message.trim(),
    source: data.source,
  };

  const response = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || 'Unable to send inquiry');
  }
}
