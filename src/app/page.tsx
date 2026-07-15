import { readDb } from '@/lib/db';
import HomeClient from './HomeClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const db = await readDb();
  
  return <HomeClient initialData={db} />;
}
