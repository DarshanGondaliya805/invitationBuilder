import type { Metadata } from 'next';
import Link from 'next/link';
import { LiveCard } from '@/components/site/LiveCard';
import { Resume } from '@/components/site/Resume';
import { Reveal } from '@/components/site/Reveal';
import { BRAND } from '@/lib/brand';
import { LINK_DAYS } from '@/lib/expiry';
import { plans } from '@/lib/plans';
import '@/components/site/site.css';
import '@/invitations/shared/shared.css';

export const metadata: Metadata = {
  title: `${BRAND}: animated invitations and kankotri PDF`,
  description:
    'Make a wedding, engagement, birthday or baby shower invitation in Gujarati, Hindi or English. Animated link with PIN and a PDF, one-time from ₹99.',
  robots: { index: true, follow: true },
};

const designs = [
  { id: 'royal-palace', name: 'Royal Palace', for: 'Wedding, reception and engagement', create: '/create?design=royal-palace' },
  { id: 'floral-garden', name: 'Floral Garden', for: 'Wedding, reception and engagement', create: '/create?design=floral-garden' },
  { id: 'godh-bharai', name: 'Godh Bharai', for: 'Shrimant and baby shower', create: '/create/baby-shower' },
  { id: 'balloon-party', name: 'Balloon Party', for: 'Children’s birthday', create: '/create/birthday' },
];

const printed = [
  'Ganesha, shloka and your family goddess',
  'Both families: parents, grandparents, village and mosal',
  'Date with tithi and Vikram Samvat',
  'All ceremonies, from mandap muhurat to the reception',
  'Nimantrak, darshanabhilashi, tahuko and phone numbers',
  'A QR code that opens the animated invitation',
];

const steps = [
  { title: 'Fill the form', text: 'Names, dates, venue and photos. Choose the language and a design.' },
  { title: 'See it free', text: 'Walk through your own invitation on your phone. Change anything you like.' },
  { title: 'Pay once and share', text: 'You get a link, a PIN and the PDF. Send them to your guests on WhatsApp.' },
];

const questions = [
  {
    q: 'How long does the link work?',
    a: `For ${LINK_DAYS} days after you pay. If your celebration is later than that, it stays open until a week after it.`,
  },
  { q: 'Do I pay every month?', a: 'No. You pay one time for one invitation.' },
  { q: 'Who can open my invitation?', a: 'Only people who have both the link and the 6-digit PIN.' },
  { q: 'Can I see it before paying?', a: 'Yes. The full preview is free, with a “preview” mark on it.' },
  {
    q: 'Which languages can I use?',
    a: 'Gujarati, Hindi and English. The invitation’s own words change with the language; type your names and lines in the same language.',
  },
  { q: 'Do guests need an app?', a: 'No. The link opens in the browser on any phone.' },
];

export default function HomePage() {
  return (
    <main className="st">
      <header className="st-top">
        <div className="st-wrap">
          <Link className="st-brand" href="/">
            <img src="/site/logo-wordmark.png" alt={BRAND} width={116} height={46} />
          </Link>
          <nav>
            <a href="#designs">Designs</a>
            <a href="#price">Price</a>
            <Resume />
            <Link className="st-button is-small" href="/create">
              Create
            </Link>
          </nav>
        </div>
      </header>

      <LiveCard />

      <section id="designs" className="st-designs">
        <div className="st-wrap">
          <Reveal as="h2">Choose how your guests are welcomed</Reveal>
          <ul>
            {designs.map((design) => (
              <Reveal as="li" key={design.id}>
                <a className="st-phone" href={`/sample/${design.id}?lang=gu`} target="_blank" rel="noopener">
                  <span>
                    <img src={`/site/${design.id}-1.webp`} alt={`${design.name} opening screen`} loading="lazy" />
                    <img src={`/site/${design.id}-2.webp`} alt="" loading="lazy" />
                  </span>
                </a>
                <h3>{design.name}</h3>
                <p>{design.for}</p>
                <p className="st-samples">
                  See sample:
                  <a href={`/sample/${design.id}?lang=gu`} target="_blank" rel="noopener" lang="gu">
                    ગુજરાતી
                  </a>
                  <a href={`/sample/${design.id}?lang=hi`} target="_blank" rel="noopener" lang="hi">
                    हिन्दी
                  </a>
                  <a href={`/sample/${design.id}`} target="_blank" rel="noopener">
                    English
                  </a>
                </p>
                <Link className="st-button is-small" href={design.create}>
                  Create with this
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="st-pdf">
        <div className="st-wrap st-pdf-grid">
          <Reveal className="st-sheets">
            <img src="/site/kankotri-2.webp" alt="Inside page of a Gujarati wedding PDF" loading="lazy" />
            <img src="/site/kankotri-3.webp" alt="Family page of the PDF" loading="lazy" />
            <img src="/site/kankotri-1.webp" alt="Front of the PDF with Ganesha and the couple’s names" loading="lazy" />
          </Reveal>
          <Reveal>
            <h2>A PDF made like a real kankotri</h2>
            <p>Fill in only what your family prints. Each line has its place.</p>
            <ul>
              {printed.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="st-steps">
        <div className="st-wrap">
          <Reveal as="h2">Ready in a few minutes</Reveal>
          <ol>
            {steps.map((step) => (
              <Reveal as="li" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="price" className="st-price">
        <div className="st-wrap">
          <Reveal as="h2">Pay once for one invitation</Reveal>
          <ul>
            {plans.map((plan) => (
              <Reveal as="li" key={plan.id} className={plan.id === 'celebration' ? 'is-middle' : ''}>
                <h3>{plan.name}</h3>
                <p className="st-rupees">₹{plan.price}</p>
                <ul>
                  {plan.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
          <p className="st-small">For birthday and baby shower invitations the same prices apply.</p>
          <p className="st-actions">
            <Link className="st-button" href="/create">
              Create my invitation
            </Link>
          </p>
        </div>
      </section>

      <section className="st-faq">
        <div className="st-wrap">
          <Reveal as="h2">Questions families ask</Reveal>
          {questions.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="st-foot">
        <div className="st-wrap">
          <p className="st-brand">
            <img src="/site/logo.png" alt={`${BRAND}: Create, Celebrate, Share`} width={220} height={123} />
          </p>
          <nav>
            <Link href="/create">Wedding or engagement</Link>
            <Link href="/create/birthday">Birthday</Link>
            <Link href="/create/baby-shower">Baby shower</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
