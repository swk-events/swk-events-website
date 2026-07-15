import fs from 'fs/promises';
import path from 'path';

export interface Banner {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  type: 'video' | 'image';
}

export interface EventOffer {
  id: string;
  title: string;
  image: string;
  description: string;
  scope: string;
}

export interface Review {
  id: string;
  company: string;
  rating: number;
  text: string;
  approved: boolean;
}

export interface MessageInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  event: string;
  message: string;
  date: string;
}

export interface Database {
  banners: Banner[];
  events: EventOffer[];
  reviews: Review[];
  messages: MessageInquiry[];
}

const DB_PATH = path.join(process.cwd(), 'src/data/db.json');

// Default initial data in case the file doesn't exist
const INITIAL_DATA: Database = {
  banners: [],
  events: [],
  reviews: [],
  messages: []
};

export async function readDb(): Promise<Database> {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error: unknown) {
    // If file doesn't exist, create it with initial structure
    if (error && typeof error === 'object' && 'code' in error && (error as { code?: string }).code === 'ENOENT') {
      await writeDb(INITIAL_DATA);
      return INITIAL_DATA;
    }
    console.error('Error reading database file:', error);
    return INITIAL_DATA;
  }
}

export async function writeDb(data: Database): Promise<boolean> {
  try {
    // Ensure parent directory exists (just in case)
    const dir = path.dirname(DB_PATH);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Error writing to database file:', error);
    return false;
  }
}
