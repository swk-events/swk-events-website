/**
 * Seed MySQL from src/data/db.json
 * Usage: DATABASE_URL=... node scripts/seed-mysql.mjs
 */
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { PrismaClient } from '@prisma/client';

const __dirname = dirname(fileURLToPath(import.meta.url));
const prisma = new PrismaClient();

const raw = JSON.parse(readFileSync(join(__dirname, '../src/data/db.json'), 'utf8'));

async function main() {
  console.log('Seeding MySQL...');

  for (const [index, banner] of (raw.banners || []).entries()) {
    await prisma.banner.upsert({
      where: { id: String(banner.id) },
      create: {
        id: String(banner.id),
        url: banner.url,
        title: banner.title,
        subtitle: banner.subtitle || '',
        type: banner.type === 'video' ? 'video' : 'image',
        sortOrder: index,
      },
      update: {
        url: banner.url,
        title: banner.title,
        subtitle: banner.subtitle || '',
        type: banner.type === 'video' ? 'video' : 'image',
        sortOrder: index,
      },
    });
  }

  for (const event of raw.events || []) {
    await prisma.event.upsert({
      where: { id: String(event.id) },
      create: {
        id: String(event.id),
        title: event.title,
        image: event.image,
        description: event.description,
        scope: event.scope || '',
      },
      update: {
        title: event.title,
        image: event.image,
        description: event.description,
        scope: event.scope || '',
      },
    });
  }

  for (const review of raw.reviews || []) {
    await prisma.review.upsert({
      where: { id: String(review.id) },
      create: {
        id: String(review.id),
        company: review.company,
        rating: review.rating ?? 5,
        text: review.text,
        approved: review.approved ?? true,
      },
      update: {
        company: review.company,
        rating: review.rating ?? 5,
        text: review.text,
        approved: review.approved ?? true,
      },
    });
  }

  for (const msg of raw.messages || []) {
    await prisma.inquiry.upsert({
      where: { id: String(msg.id) },
      create: {
        id: String(msg.id),
        name: msg.name,
        email: msg.email,
        phone: msg.phone || '',
        event: msg.event || 'General Inquiry',
        message: msg.message,
        createdAt: msg.date ? new Date(msg.date) : new Date(),
      },
      update: {
        name: msg.name,
        email: msg.email,
        phone: msg.phone || '',
        event: msg.event || 'General Inquiry',
        message: msg.message,
      },
    });
  }

  console.log('Seed complete.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
