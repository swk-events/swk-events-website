import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';

const FOLDERS = new Set(['banners', 'events', 'gallery']);

export async function POST(request: Request) {
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN?.trim()) {
      return NextResponse.json(
        { error: 'BLOB_READ_WRITE_TOKEN is not configured' },
        { status: 500 }
      );
    }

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

    const original = file.name.replace(/[^a-zA-Z0-9._-]/g, '_') || 'upload';
    const pathname = `${folderRaw}/${Date.now()}-${original}`;

    const blob = await put(pathname, file, {
      access: 'public',
      addRandomSuffix: true,
      contentType: file.type || undefined,
    });

    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error('[upload]', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
