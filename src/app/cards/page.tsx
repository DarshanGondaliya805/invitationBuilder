import type { Metadata } from 'next';
import Link from 'next/link';
import { Resume } from '@/components/site/Resume';
import { Reveal } from '@/components/site/Reveal';
import { categories, templatesOf } from '@/invitations/cards';
import { BRAND } from '@/lib/brand';
import { LINK_DAYS } from '@/lib/expiry';
import { CARD_PLAN } from '@/lib/plans';
import '@/components/site/site.css';
import './cards-landing.css';

export const metadata: Metadata = {
  title: `Birthday, anniversary and opening invitation cards for ₹${CARD_PLAN.price} | ${BRAND}`,
  description: `Make a painted invitation card for a birthday, anniversary, shop opening, griha pravesh, baby ceremony, puja or party. One or two pages, Gujarati, Hindi or English. ₹${CARD_PLAN.price} for each card.`,
  robots: { index: true, follow: true },
};

const steps = [
  { title: 'Pick a design', text: 'Choose your occasion, then one of the painted designs.' },
  { title: 'Fill a short form', text: 'Name, date, place. Type in English and our free converter writes Gujarati or Hindi.' },
  { title: 'Look, then pay', text: `See every page first. Pay ₹${CARD_PLAN.price} and download the PDF.` },
];

const questions = [
  { q: 'What do I get?', a: 'A print-ready A5 PDF with one or two pages. Send it on WhatsApp or print it.' },
  { q: 'What is on the second page?', a: 'The programme with times, a map code to your venue, phone numbers and the reply date. It is optional.' },
  { q: 'Can I see it before paying?', a: 'Yes. Every page is shown with a preview mark. You pay only when you are happy.' },
  { q: 'Can I change details after paying?', a: `Yes. For ${LINK_DAYS} days you can change a detail and download the PDF again at no cost.` },
  { q: 'Which languages can I use?', a: 'Gujarati, Hindi and English. Type names in English letters and tap one button to convert them.' },
  { q: 'I want a wedding card.', a: 'Wedding and engagement cards have their own service with five painted kankotri designs.' },
];

export default function CardsPage() {
  return (
    <main className="st cs">
      <header className="st-top">
        <div className="st-wrap">
          <Link className="st-brand" href="/">
            <img src="/site/logo-wordmark.png" alt={BRAND} width={116} height={46} />
          </Link>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/pdf">Wedding PDF</Link>
            <Resume />
            <a className="st-button is-small" href="#occasions">
              Pick an occasion
            </a>
          </nav>
        </div>
      </header>

      <section className="cs-hero">
        <div className="st-wrap cs-hero-grid">
          <div>
            <p className="st-pill">1 or 2 pages · A5 PDF</p>
            <h1>An invitation card for every occasion, ₹{CARD_PLAN.price}</h1>
            <p>
              Birthday, anniversary, shop opening, griha pravesh, baby ceremony, puja or a party. Pick a painted design, fill a short form and
              download your card in Gujarati, Hindi or English.
            </p>
            <p className="st-actions">
              <a className="st-button" href="#occasions">
                See the designs
              </a>
              <Link className="st-button is-quiet" href="/cards/sample/golden?lang=gu" target="_blank">
                See a Gujarati sample
              </Link>
            </p>
          </div>
          <div className="cs-fan" aria-hidden="true">
            <img src="/site/cards/golden.jpg" alt="" width={240} height={340} />
            <img src="/site/cards/ribbon.jpg" alt="" width={240} height={340} />
            <img src="/site/cards/party.jpg" alt="" width={240} height={340} />
          </div>
        </div>
      </section>

      <nav className="cs-chips" aria-label="Occasions">
        <div className="st-wrap">
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <a href={`#${category.id}`}>{category.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div id="occasions">
        {categories.map((category, index) => (
          <section key={category.id} id={category.id} className={`cs-category${index % 2 ? ' is-tint' : ''}`}>
            <div className="st-wrap">
              <Reveal as="h2">{category.name}</Reveal>
              <p className="cs-blurb">{category.blurb}</p>
              <ul className="cs-grid">
                {templatesOf(category.id).map((template) => (
                  <Reveal as="li" key={template.id}>
                    <Link href={`/cards/create?template=${template.id}`} className="cs-card">
                      <img src={`/site/cards/${template.id}.jpg`} alt={`${template.name} card`} width={360} height={509} loading="lazy" />
                    </Link>
                    <h3>{template.name}</h3>
                    <p>{template.hint}</p>
                    <p className="cs-actions">
                      <Link className="st-button is-small" href={`/cards/create?template=${template.id}`}>
                        Use this design
                      </Link>
                      <Link className="cs-sample" href={`/cards/sample/${template.id}`} target="_blank">
                        See sample
                      </Link>
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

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

      <section className="cs-price">
        <div className="st-wrap">
          <Reveal as="h2">One small price</Reveal>
          <div className="cs-price-card">
            <p className="st-rupees">₹{CARD_PLAN.price}</p>
            <p>for each card, one or two pages</p>
            <a className="st-button" href="#occasions">
              Pick a design
            </a>
          </div>
          <p className="st-small cs-more">
            Making a wedding card? <Link href="/pdf">See the wedding PDF</Link> from ₹79. Want an animated link with a PIN?{' '}
            <Link href="/create">Make an animated invitation</Link> from ₹99.
          </p>
        </div>
      </section>

      <section className="st-faq">
        <div className="st-wrap">
          <Reveal as="h2">Questions</Reveal>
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
          <p className="st-secure">Pay safely with UPI, cards or net banking through Razorpay. Preview free. No subscription.</p>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/pdf">Wedding PDF</Link>
            <Link href="/create">Animated invitation</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
