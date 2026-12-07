'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import { confirmPayment, startPayment } from '@/app/actions';
import type { PlanId } from '@/lib/plans';

type Choice = { id: PlanId; name: string; price: number; includes: string[]; leftOut: string[] };

type Paid = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

const loadCheckout = () =>
  new Promise<void>((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error('Checkout did not load'));
    };
    document.body.append(script);
  });

type PlanPickerProps = { token: string; plans: Choice[]; suggested: PlanId; practice: boolean };

export const PlanPicker = ({ token, plans, suggested, practice }: PlanPickerProps) => {
  const [chosen, setChosen] = useState(suggested);
  const [problem, setProblem] = useState('');
  const [busy, start] = useTransition();
  const plan = plans.find(({ id }) => id === chosen)!;

  const confirm = (paid: Paid) =>
    start(async () => {
      const saved = await confirmPayment(token, {
        orderId: paid.razorpay_order_id,
        paymentId: paid.razorpay_payment_id,
        signature: paid.razorpay_signature,
      }).catch(() => false);
      if (!saved) {
        setProblem(`We could not confirm your payment. Reload this page in a minute. Payment ID: ${paid.razorpay_payment_id}`);
      }
    });

  const pay = () =>
    start(async () => {
      setProblem('');
      try {
        const result = await startPayment(token, chosen);
        if ('problem' in result) return setProblem(result.problem);
        if (!('checkout' in result)) return;
        await loadCheckout();
        const { key, orderId, amount, description } = result.checkout;
        new window.Razorpay!({
          key,
          order_id: orderId,
          amount,
          currency: 'INR',
          name: 'Wedding invitation',
          description,
          theme: { color: '#8c1c28' },
          handler: confirm,
        }).open();
      } catch {
        setProblem('The payment page did not open. Check your internet and try again.');
      }
    });

  return (
    <div>
      <fieldset className="fm-plans">
        <legend>Choose your plan</legend>
        {plans.map((choice) => (
          <label key={choice.id} className="fm-plan">
            <input type="radio" name="plan" checked={choice.id === chosen} onChange={() => setChosen(choice.id)} />
            <span className="fm-plan-name">
              {choice.name}
              <strong>₹{choice.price}</strong>
            </span>
            <span className="fm-plan-list">{choice.includes.join(', ')}</span>
            {choice.leftOut.length > 0 && (
              <span className="fm-plan-missing">Will not show {choice.leftOut.join(', ')}.</span>
            )}
          </label>
        ))}
      </fieldset>
      <Link className="fm-plan-preview" href={`/my/${token}/preview?plan=${chosen}`}>
        Preview the {plan.name} plan
      </Link>
      {practice && <p className="fm-help">Practice mode: no payment keys are set, so no money is taken.</p>}
      {problem && (
        <p className="fm-problem" role="alert">
          {problem}
        </p>
      )}
      <button type="button" className="fm-button" onClick={pay} disabled={busy}>
        {busy ? 'Please wait' : practice ? `Practise paying ₹${plan.price}` : `Pay ₹${plan.price} and get my link`}
      </button>
    </div>
  );
};
