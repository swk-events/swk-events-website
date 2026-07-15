import { readDb } from '@/lib/db';
import EventsClient from './EventsClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Events We Specialize In | SwK Event Planner Dubai",
  description: "Browse our premium event planning services including corporate summits, product launches, galas, award ceremonies, and luxury private celebrations.",
};

export default async function EventsPage() {
  const db = await readDb();
  
  return <EventsClient initialEvents={db.events} />;
}
