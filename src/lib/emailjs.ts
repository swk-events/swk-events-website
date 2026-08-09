'use client';

import emailjs from '@emailjs/browser';

export type InquiryEmailPayload = {
  name: string;
  email: string;
  phone?: string;
  event: string;
  message: string;
  /** Where the inquiry was submitted from */
  source?: string;
};

function getEmailJsConfig() {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

  if (!serviceId || !templateId || !publicKey) {
    return null;
  }

  return { serviceId, templateId, publicKey };
}

/**
 * Sends an inquiry notification via EmailJS.
 * Template variables expected in your EmailJS template:
 *   {{name}}, {{email}}, {{phone}}, {{event}}, {{message}}, {{source}}, {{reply_to}}
 */
export async function sendInquiryEmail(data: InquiryEmailPayload): Promise<void> {
  const config = getEmailJsConfig();
  if (!config) {
    console.warn(
      '[EmailJS] Missing NEXT_PUBLIC_EMAILJS_SERVICE_ID, TEMPLATE_ID, or PUBLIC_KEY — skipping email.'
    );
    return;
  }

  await emailjs.send(
    config.serviceId,
    config.templateId,
    {
      name: data.name,
      email: data.email,
      reply_to: data.email,
      phone: data.phone?.trim() || 'Not provided',
      event: data.event,
      message: data.message,
      source: data.source || 'Website inquiry',
    },
    { publicKey: config.publicKey }
  );
}
