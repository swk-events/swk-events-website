import { readDb } from '@/lib/db';
import Reviews from '@/components/Reviews';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Client Testimonials & Reviews | SwK Event Planner Dubai',
  description:
    "Read reviews and endorsements from our corporate partners and luxury clientele regarding SwK Event Planner's execution excellence in Dubai.",
  path: '/reviews',
});

export default async function ReviewsPage() {
  const db = await readDb();
  
  return (
    <div className="pt-20 bg-background">
      <Reviews reviews={db.reviews} />
    </div>
  );
}
