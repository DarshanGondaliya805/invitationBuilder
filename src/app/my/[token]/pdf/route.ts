import { printPdf } from '@/lib/pdf';
import { findByToken, isExpired } from '@/lib/store';

/** The customer's download. Only paid invitations have one. */
export async function GET(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const invitation = findByToken((await params).token);
  if (!invitation?.slug || isExpired(invitation)) return new Response('Not found', { status: 404 });

  // The address guests will use. Set SITE_URL once the site has its own domain.
  const site =
    process.env.SITE_URL?.replace(/\/$/, '') ??
    `${request.headers.get('x-forwarded-proto') ?? 'http'}://${request.headers.get('host')}`;
  const own = `http://localhost:${process.env.PORT ?? 3210}`;
  const file = await printPdf(`${own}/my/${invitation.token}/print?site=${encodeURIComponent(site)}`);

  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${invitation.slug.replace(/-[a-f0-9]{6}$/, '')}-invitation.pdf"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
