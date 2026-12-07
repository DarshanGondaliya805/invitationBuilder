import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { planOf, type PlanId } from './plans';
import { addOrder, findById, findOrder, markPaid, publish, type StoredInvitation } from './store';

const keys = () => {
  const key = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  return key && secret ? { key, secret } : null;
};

/**
 * "practice" creates links without money so the site can be tried on your own computer.
 * A built site without keys is "off": it never gives links away.
 */
export const paymentMode = () => {
  if (keys()) return 'razorpay';
  return process.env.NODE_ENV === 'production' ? 'off' : 'practice';
};

export const createOrder = async (invitation: StoredInvitation, planId: PlanId) => {
  const { key, secret } = keys()!;
  const amount = planOf(planId).price * 100; // paise
  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ amount, currency: 'INR', receipt: invitation.id, notes: { plan: planId } }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Razorpay answered ${response.status}: ${await response.text()}`);
  const { id } = (await response.json()) as { id: string };
  addOrder({ id, invitationId: invitation.id, plan: planId, amount });
  return { key, orderId: id, amount };
};

const matches = (text: string, secret: string, signature: string) => {
  const expected = Buffer.from(createHmac('sha256', secret).update(text).digest('hex'));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
};

export const isSignedByRazorpay = (orderId: string, paymentId: string, signature: string) => {
  const pair = keys();
  return Boolean(pair) && matches(`${orderId}|${paymentId}`, pair!.secret, signature);
};

export const isSignedWebhook = (body: string, signature: string) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  return Boolean(secret) && matches(body, secret!, signature);
};

/** Safe to call twice: the browser and Razorpay's webhook both report the same payment. */
export const completeOrder = (orderId: string, paymentId: string) => {
  const order = findOrder(orderId);
  if (!order) return;
  markPaid(order.id, paymentId);
  const invitation = findById(order.invitationId);
  if (invitation) publish(invitation, order.plan);
};
