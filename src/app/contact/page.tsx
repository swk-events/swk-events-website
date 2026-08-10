import { readDb } from '@/lib/db';
import Contact from '@/components/Contact';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Inquire & Consultations | SwK Event Planner Dubai',
  description:
    "Contact our event directors to discuss your event's architectural design and logistics. Request a consultation for luxury and corporate events in Dubai.",
  path: '/contact',
});

export default async function ContactPage() {
  const db = await readDb();

  return <Contact events={db.events} />;
}
