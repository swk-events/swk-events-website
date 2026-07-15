import { readDb } from '@/lib/db';
import Reviews from '@/components/Reviews';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Client Testimonials & Reviews | SwK Event Planner Dubai",
  description: "Read reviews and endorsements from our corporate partners and luxury clientele regarding SwK Event Planner's execution excellence.",
};

export default async function ReviewsPage() {
  const db = await readDb();
  
  return (
    <div className="pt-20 bg-background">
      <Reviews reviews={db.reviews} />
    </div>
  );
}
