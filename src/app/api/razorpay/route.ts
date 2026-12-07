import { completeOrder, isSignedWebhook } from '@/lib/payments';

type PaidEvent = {
  event: string;
  payload: { order: { entity: { id: string } }; payment: { entity: { id: string } } };
};

/** Razorpay calls this after a payment, so a closed browser does not lose a paid order. */
export async function POST(request: Request) {
  const body = await request.text();
  if (!isSignedWebhook(body, request.headers.get('x-razorpay-signature') ?? '')) {
    return new Response('Bad signature', { status: 400 });
  }
  const { event, payload } = JSON.parse(body) as PaidEvent;
  if (event === 'order.paid') completeOrder(payload.order.entity.id, payload.payment.entity.id);
  return new Response('ok');
}
