import { readDb } from '@/lib/db';
import Contact from '@/components/Contact';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Inquire & Consultations | SwK Event Planner Dubai',
  description:
    "Contact our event directors to discuss your event's architectural design and logistics. Request a consultation for luxury and corporate events.",
};

export default async function ContactPage() {
  const db = await readDb();

  return <Contact events={db.events} />;
}
