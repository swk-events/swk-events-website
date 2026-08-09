import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';

const FOLDERS = new Set(['banners', 'events', 'gallery']);

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get('file');
    const folderRaw = String(form.get('folder') || 'gallery');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'file is required' }, { status: 400 });
    }
    if (!FOLDERS.has(folderRaw)) {
      return NextResponse.json({ error: 'Invalid folder' }, { status: 400 });
    }
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large (max 50MB)' }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const original = file.name.replace(/[^a-zA-Z0-9._-]/g, '_') || 'upload';
    const filename = `${Date.now()}-${original}`;
    const dir = path.join(process.cwd(), 'public', 'uploads', folderRaw);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, filename), bytes);

    const url = `/uploads/${folderRaw}/${filename}`;
    return NextResponse.json({ url });
  } catch (error) {
    console.error('[upload]', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
