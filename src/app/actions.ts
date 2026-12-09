'use server';

import { refresh } from 'next/cache';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { copy, findLanguage } from '@/invitations/copy';
import { isOccasionCard } from '@/invitations/types';
import { completeOrder, createOrder, isSignedByRazorpay, paymentMode } from '@/lib/payments';
import { findPlan, isPdfOnly, isPdfProduct, pdfPlanOf, planOf } from '@/lib/plans';
import { FormProblem, dropUnusedPhotos, readInvitation } from '@/lib/read-form';
import {
  checkPin,
  createDraft,
  findBySlug,
  findByToken,
  findOrder,
  guestPass,
  isExpired,
  isGuestPass,
  newId,
  publish,
  purgeExpired,
  saveReply,
  updateData,
} from '@/lib/store';

export type FormResult = { problem: string };

/** Creates a draft, or saves changes when a private token is given. */
export async function saveInvitation(token: string | null, form: FormData): Promise<FormResult> {
  purgeExpired();
  const existing = token ? findByToken(token) : null;
  if (token && !existing) return { problem: 'This invitation no longer exists.' };

  const id = existing?.id ?? newId();
  let next: string;
  try {
    const data = await readInvitation(id, form, existing?.data);
    if (existing) {
      updateData(existing, data);
      next = existing.token;
    } else {
      next = createDraft(id, data);
    }
    await dropUnusedPhotos(id, data);
  } catch (error) {
    if (error instanceof FormProblem) return { problem: error.message };
    throw error;
  }
  // A card bought as a PDF only has its own pages.
  const saved = await readBack(next);
  redirect(isOccasionCard(saved) ? `/cards/${next}` : isPdfOnly(saved) ? `/pdf/${next}` : `/my/${next}/preview`);
}

const readBack = async (token: string) => findByToken(token)!.data;

export type PaymentStart =
  | { checkout: { key: string; orderId: string; amount: number; description: string } }
  | { done: true }
  | { problem: string };

/**
 * Opens a Razorpay order, or in practice mode creates the link at once.
 * Pages are re-rendered with refresh(), not a redirect: that would use the server's own
 * address and put it in the guest link.
 */
export async function startPayment(token: string, planId: string): Promise<PaymentStart> {
  const invitation = findByToken(token);
  // A PDF-only card always costs the price of its edition, whatever the page says.
  const plan = invitation && isPdfProduct(invitation.data) ? pdfPlanOf(invitation.data) : findPlan(planId);
  if (!invitation || isExpired(invitation) || !plan) return { problem: 'Please reload the page and try again.' };
  if (invitation.slug) {
    refresh();
    return { done: true };
  }

  const mode = paymentMode();
  if (mode === 'off') return { problem: 'Payment is not available right now. Please try again later.' };
  if (mode === 'practice') {
    publish(invitation, plan.id);
    refresh();
    return { done: true };
  }

  try {
    const order = await createOrder(invitation, plan.id);
    return { checkout: { ...order, description: `${plan.name}` } };
  } catch (error) {
    console.error('Razorpay order failed', error);
    return { problem: 'The payment page did not open. You have not been charged. Please try again.' };
  }
}

export async function confirmPayment(
  token: string,
  paid: { orderId: string; paymentId: string; signature: string },
): Promise<boolean> {
  const invitation = findByToken(token);
  const order = findOrder(String(paid.orderId));
  if (!invitation || !order || order.invitationId !== invitation.id) return false;
  if (!isSignedByRazorpay(order.id, String(paid.paymentId), String(paid.signature))) return false;
  completeOrder(order.id, String(paid.paymentId));
  refresh();
  return true;
}

const passName = 'guest';

export async function enterPin(slug: string, form: FormData): Promise<FormResult> {
  const invitation = findBySlug(slug);
  if (!invitation || isExpired(invitation)) return { problem: 'This invitation is no longer open.' };
  const words = copy[findLanguage(invitation.data.language)].pin;

  const head = await headers();
  const guest = head.get('x-forwarded-for')?.split(',').pop()?.trim() || 'unknown';
  const result = checkPin(invitation, String(form.get('pin') ?? '').trim(), guest);
  if (result === 'locked') return { problem: words.locked };
  if (result === 'wrong') return { problem: words.wrong };

  (await cookies()).set(passName, guestPass(invitation), {
    httpOnly: true,
    sameSite: 'lax',
    secure: head.get('x-forwarded-proto') === 'https',
    path: `/i/${slug}`,
    expires: new Date(invitation.expiresAt),
  });
  redirect(`/i/${slug}`);
}

export async function sendReply(
  slug: string,
  reply: { name: string; coming: boolean; guests: number },
): Promise<boolean> {
  const invitation = findBySlug(slug);
  const pass = (await cookies()).get(passName)?.value;
  if (!invitation || isExpired(invitation) || !isGuestPass(invitation, pass)) return false;
  if (!planOf(invitation.plan).has.replies) return false;
  const name = String(reply.name).trim().slice(0, 60);
  if (!name) return false;
  const coming = reply.coming === true;
  const guests = coming ? Math.min(10, Math.max(1, Math.round(Number(reply.guests)) || 1)) : 0;
  saveReply(invitation.id, { name, coming, guests });
  return true;
}
