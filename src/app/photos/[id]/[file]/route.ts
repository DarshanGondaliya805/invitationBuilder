import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { findById, isExpired, photoDir } from '@/lib/store';

/** Photo names are random, so only someone shown the invitation can ask for one. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string; file: string }> }) {
  const { id, file } = await params;
  const missing = new Response('Not found', { status: 404 });
  if (!/^[a-f0-9]{18}$/.test(id) || !/^[a-f0-9-]{36}\.webp$/.test(file)) return missing;
  const invitation = findById(id);
  if (!invitation || isExpired(invitation)) return missing;
  const picture = await readFile(path.join(photoDir(id), file)).catch(() => null);
  if (!picture) return missing;
  return new Response(new Uint8Array(picture), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'private, max-age=86400', 'X-Robots-Tag': 'noindex' },
  });
}
