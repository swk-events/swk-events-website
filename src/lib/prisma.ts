import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '@prisma/client';
import { neonConfig } from '@neondatabase/serverless';
import ws from 'ws';

neonConfig.webSocketConstructor = ws;

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

const DB_URL_KEYS = [
  'POSTGRES_PRISMA_URL',
  'POSTGRES_URL',
  'DATABASE_URL',
  // Vercel shared / prefixed Neon vars (custom prefix when linking Storage)
  'swk_events_POSTGRES_PRISMA_URL',
  'swk_events_POSTGRES_URL',
  'swk_events_DATABASE_URL',
] as const;

/** Resolve Neon / Vercel Postgres URL from common env names (including prefixes). */
export function resolveDatabaseUrl(): string {
  let raw = '';
  for (const key of DB_URL_KEYS) {
    const value = process.env[key]?.trim();
    if (value) {
      raw = value;
      break;
    }
  }

  if (!raw || raw.includes('USER:PASSWORD') || raw.includes('@HOST')) {
    return '';
  }

  try {
    const url = new URL(raw);
    if (!url.searchParams.has('sslmode')) {
      url.searchParams.set('sslmode', 'require');
    }
    if (!url.searchParams.has('connect_timeout')) {
      url.searchParams.set('connect_timeout', '15');
    }
    if (url.hostname.includes('-pooler') && !url.searchParams.has('pgbouncer')) {
      url.searchParams.set('pgbouncer', 'true');
    }
    return url.toString();
  } catch {
    return raw;
  }
}

function createPrismaClient() {
  const connectionString = resolveDatabaseUrl();
  if (!connectionString) {
    console.error(
      '[prisma] Missing DB URL. Expected POSTGRES_PRISMA_URL (or swk_events_POSTGRES_PRISMA_URL) in Vercel env.'
    );
    return new PrismaClient({ log: ['error'] });
  }

  const adapter = new PrismaNeon({ connectionString });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
