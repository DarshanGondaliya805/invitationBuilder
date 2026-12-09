'use client';

import { useState, useTransition } from 'react';
import { confirmPayment, startPayment } from '@/app/actions';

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

type PayPdfProps = { token: string; price: number; practice: boolean };

/** One button: pay for the PDF, then the page shows the download. */
export const PayPdf = ({ token, price, practice }: PayPdfProps) => {
  const [problem, setProblem] = useState('');
  const [busy, start] = useTransition();

  const confirm = (paid: Paid) =>
    start(async () => {
      const saved = await confirmPayment(token, {
        orderId: paid.razorpay_order_id,
        paymentId: paid.razorpay_payment_id,
        signature: paid.razorpay_signature,
      }).catch(() => false);
      if (!saved) setProblem(`We could not confirm your payment. Reload this page in a minute. Payment ID: ${paid.razorpay_payment_id}`);
    });

  const pay = () =>
    start(async () => {
      setProblem('');
      try {
        const result = await startPayment(token, 'pdf');
        if ('problem' in result) return setProblem(result.problem);
        if (!('checkout' in result)) return;
        await loadCheckout();
        const { key, orderId, amount, description } = result.checkout;
        new window.Razorpay!({
          key,
          order_id: orderId,
          amount,
          currency: 'INR',
          name: 'PDF invitation',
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
      {practice && <p className="fm-help">Practice mode: no payment keys are set, so no money is taken.</p>}
      {problem && (
        <p className="fm-problem" role="alert">
          {problem}
        </p>
      )}
      <button type="button" className="fm-button" onClick={pay} disabled={busy}>
        {busy ? 'Please wait' : practice ? `Practise paying ₹${price}` : `Pay ₹${price} and download the PDF`}
      </button>
    </div>
  );
};
