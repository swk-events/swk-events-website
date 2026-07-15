/**
 * One-time migration: copies src/data/db.json into Firestore.
 *
 * Prerequisites:
 *   1. Fill in NEXT_PUBLIC_FIREBASE_* in .env.local
 *   2. Create an admin user in Firebase Console -> Authentication -> Users
 *   3. Set SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD in .env.local
 *
 * Run: npm run seed
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// Minimal .env.local loader (no dotenv dependency)
function loadEnv(file) {
  try {
    const content = readFileSync(resolve(process.cwd(), file), 'utf-8');
    for (const line of content.split('\n')) {
      const match = line.match(/^\s*([\w.]+)\s*=\s*(.*)\s*$/);
      if (match && !(match[1] in process.env)) {
        process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
      }
    }
  } catch {
    /* file may not exist */
  }
}

loadEnv('.env.local');
loadEnv('.env');

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!config.apiKey || !config.projectId) {
  console.error('Missing NEXT_PUBLIC_FIREBASE_* variables in .env.local — fill them in first.');
  process.exit(1);
}

const email = process.env.SEED_ADMIN_EMAIL;
const password = process.env.SEED_ADMIN_PASSWORD;

if (!email || !password) {
  console.error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env.local (the admin user you created in Firebase Auth).');
  process.exit(1);
}

const app = initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app);

const data = JSON.parse(readFileSync(resolve(process.cwd(), 'src/data/db.json'), 'utf-8'));

console.log(`Signing in as ${email}...`);
await signInWithEmailAndPassword(auth, email, password);
console.log('Signed in. Seeding Firestore...');

async function seedCollection(name, items, extra = () => ({})) {
  for (let i = 0; i < items.length; i++) {
    const { id, ...rest } = items[i];
    await setDoc(doc(db, name, id), { ...rest, ...extra(items[i], i) });
  }
  console.log(`  ${name}: ${items.length} document(s)`);
}

await seedCollection('banners', data.banners ?? [], (_, i) => ({ createdAt: i + 1 }));
await seedCollection('events', data.events ?? [], (_, i) => ({ createdAt: i + 1 }));
await seedCollection('reviews', data.reviews ?? [], (_, i) => ({ createdAt: i + 1 }));
await seedCollection('inquiries', data.messages ?? []);

console.log('Done. Your content is now in Firestore.');
process.exit(0);
