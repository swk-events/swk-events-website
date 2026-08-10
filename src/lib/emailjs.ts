import 'server-only';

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
  // Required when EmailJS Account → Security → "Use Private Key" is enabled
  const privateKey = process.env.EMAILJS_PRIVATE_KEY?.trim();

  if (!serviceId || !templateId || !publicKey) {
    return null;
  }

  return { serviceId, templateId, publicKey, privateKey };
}

function formatInquiryTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Dubai',
  }).format(new Date());
}

/**
 * Sends an inquiry notification via EmailJS REST API (server-only).
 * Template variables: {{name}} {{email}} {{reply_to}} {{phone}} {{event}} {{message}} {{source}} {{time}}
 */
export async function sendInquiryEmail(data: InquiryEmailPayload): Promise<void> {
  const config = getEmailJsConfig();
  if (!config) {
    console.warn(
      '[EmailJS] Missing NEXT_PUBLIC_EMAILJS_SERVICE_ID, TEMPLATE_ID, or PUBLIC_KEY — skipping email.'
    );
    return;
  }

  if (!config.privateKey) {
    console.warn(
      '[EmailJS] EMAILJS_PRIVATE_KEY is missing. Account Security has private-key mode enabled — add the private key to .env.local.'
    );
  }

  const body: Record<string, unknown> = {
    service_id: config.serviceId,
    template_id: config.templateId,
    user_id: config.publicKey,
    template_params: {
      name: data.name,
      email: data.email,
      reply_to: data.email,
      phone: data.phone?.trim() || 'Not provided',
      event: data.event,
      message: data.message,
      source: data.source || 'Website inquiry',
      time: formatInquiryTime(),
    },
  };

  if (config.privateKey) {
    body.accessToken = config.privateKey;
  }

  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`EmailJS failed (${response.status}): ${text}`);
  }
}
