import type { Metadata } from 'next';
import Link from 'next/link';
import { ConverterDemo } from '@/components/site/ConverterDemo';
import { Counter } from '@/components/site/Counter';
import { LiveCard } from '@/components/site/LiveCard';
import { Resume } from '@/components/site/Resume';
import { Reveal } from '@/components/site/Reveal';
import { categories, templatesOf } from '@/invitations/cards';
import { templates } from '@/invitations/kankotri';
import { BRAND } from '@/lib/brand';
import { LINK_DAYS } from '@/lib/expiry';
import { ceremonies } from '@/lib/fields';
import { CARD_PLAN, PDF_PLAN, PHOTO_PLAN, plans } from '@/lib/plans';
import { facts, madeSoFar, reasons, shownTestimonials } from '@/lib/trust';
import '@/components/site/site.css';
import '@/components/site/home.css';
import '@/invitations/shared/shared.css';

export const metadata: Metadata = {
  title: `${BRAND}: animated invitations and kankotri PDF`,
  description:
    'Make a wedding, engagement, birthday or baby shower invitation in Gujarati, Hindi or English. Animated link with PIN and a PDF, one-time from ₹99. PDF only for ₹79.',
  robots: { index: true, follow: true },
};

const animated = [
  { id: 'royal-palace', name: 'Royal Palace', for: 'Wedding, engagement', href: '/sample/royal-palace?lang=gu' },
  { id: 'floral-garden', name: 'Floral Garden', for: 'Wedding, engagement', href: '/sample/floral-garden?lang=gu' },
  { id: 'godh-bharai', name: 'Godh Bharai', for: 'Shrimant, baby shower', href: '/sample/godh-bharai?lang=gu' },
  { id: 'balloon-party', name: 'Balloon Party', for: 'Children’s birthday', href: '/sample/balloon-party?lang=gu' },
];

const steps = [
  { title: 'Fill the form', text: 'Names, dates, venue and photos. Choose Gujarati, Hindi or English and a design.' },
  { title: 'See it free', text: 'Walk through your own invitation on your phone. Change anything you like.' },
  { title: 'Pay once and share', text: 'Get a link, a PIN and the PDF. Send them to your guests on WhatsApp.' },
];

const questions = [
  { q: 'How long does the link work?', a: `For ${LINK_DAYS} days after you pay. If your celebration is later than that, it stays open until a week after it.` },
  { q: 'Do I pay every month?', a: 'No. You pay one time for one invitation.' },
  { q: 'Who can open my invitation?', a: 'Only people who have both the link and the 6-digit PIN.' },
  { q: 'Can I see it before paying?', a: 'Yes. The full preview is free, with a “preview” mark on it.' },
  { q: 'Which languages can I use?', a: 'Gujarati, Hindi and English. Type names in English letters and our free converter changes them for you.' },
  { q: 'Do guests need an app?', a: 'No. The link opens in the browser on any phone.' },
];

/** The ceremony paintings, shown twice so the ribbon can loop without a gap. */
const ribbon = [...ceremonies, ...ceremonies];

export default function HomePage() {
  const reviews = shownTestimonials();

  return (
    <main className="st hm">
      <header className="st-top">
        <div className="st-wrap">
          <Link className="st-brand" href="/">
            <img src="/site/logo-wordmark.png" alt={BRAND} width={116} height={46} />
          </Link>
          <nav>
            <a href="#services">Two ways</a>
            <a href="#collection">Collection</a>
            <Link href="/pdf">PDF only ₹{PDF_PLAN.price}</Link>
            <Link href="/cards">Cards ₹{CARD_PLAN.price}</Link>
            {reviews.length > 0 && <a href="#love">Reviews</a>}
            <a href="#price">Price</a>
            <Resume />
            <Link className="st-button is-small" href="/create">
              Create
            </Link>
          </nav>
        </div>
      </header>

      <LiveCard />

      <section className="st-facts" aria-label={`${BRAND} in numbers`}>
        <div className="st-wrap">
          <ul>
            {madeSoFar !== null && (
              <li>
                <b>
                  <Counter to={madeSoFar} />+
                </b>
                <span>invitations made</span>
              </li>
            )}
            {facts.map((fact) => (
              <li key={fact.label}>
                <b>
                  <Counter to={fact.value} />
                </b>
                <span>{fact.label}</span>
                <small>{fact.note}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hm-ribbon" aria-label="Pictures for every ceremony">
        <ul>
          {ribbon.map(({ kind, name }, index) => (
            <li key={index} aria-hidden={index >= ceremonies.length || undefined}>
              <img src={`/art/royal-palace/ceremony-${kind}.webp`} alt="" loading="lazy" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className="hm-services">
        <div className="st-wrap">
          <Reveal as="h2">Two ways to invite</Reveal>
          <p className="hm-lead">Send a story your guests can open on their phone, or just print a beautiful card.</p>
          <div className="hm-panels">
            <Reveal className="hm-panel is-plum">
              <div className="hm-panel-art hm-phones" aria-hidden="true">
                <img src="/site/royal-palace-1.webp" alt="" loading="lazy" />
                <img src="/site/floral-garden-2.webp" alt="" loading="lazy" />
              </div>
              <div className="hm-panel-words">
                <h3>Animated invitation and PDF</h3>
                <p className="hm-price">
                  <small>from</small> ₹{plans[0].price}
                </p>
                <ul>
                  <li>A story link with music, countdown and map</li>
                  <li>Private 6-digit PIN, open for {LINK_DAYS} days</li>
                  <li>Guest replies and your photos</li>
                  <li>The printable PDF comes with it</li>
                </ul>
                <Link className="st-button" href="/create">
                  Make an animated invitation
                </Link>
              </div>
            </Reveal>
            <Reveal className="hm-panel is-gold">
              <div className="hm-panel-art hm-fan" aria-hidden="true">
                <img src="/art/kankotri/kutch-cover.webp" alt="" loading="lazy" />
                <img src="/art/kankotri/bandhani-cover.webp" alt="" loading="lazy" />
                <img src="/art/kankotri/pichwai-cover.webp" alt="" loading="lazy" />
              </div>
              <div className="hm-panel-words">
                <h3>PDF invitation only</h3>
                <p className="hm-price">₹{PDF_PLAN.price}</p>
                <ul>
                  <li>Five painted Gujarati cards for wedding or engagement</li>
                  <li>Type in English, get Gujarati or Hindi for free</li>
                  <li>Every box tells you what to write</li>
                  <li>Print-ready A5 PDF in minutes</li>
                  <li>
                    Photo edition with your own photos: ₹{PHOTO_PLAN.price}
                  </li>
                </ul>
                <Link className="st-button is-plum" href="/pdf">
                  Make a PDF for ₹{PDF_PLAN.price}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="cards" className="hm-occasions">
        <div className="st-wrap">
          <Reveal as="h2">Cards for every occasion, ₹{CARD_PLAN.price}</Reveal>
          <p className="hm-lead">Birthday, anniversary, shop opening and more. One or two pages, ready to send on WhatsApp.</p>
          <ul>
            {categories.map((category) => {
              const first = templatesOf(category.id)[0];
              return (
                <li key={category.id}>
                  <Link href={`/cards#${category.id}`}>
                    <img src={`/site/cards/${first.id}.jpg`} alt={`${category.name} card`} width={360} height={509} loading="lazy" />
                    <b>{category.name}</b>
                    <span>{category.blurb}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="st-actions">
            <Link className="st-button" href="/cards">
              See all card designs
            </Link>
          </p>
        </div>
      </section>

      <section id="collection" className="hm-collection">
        <div className="st-wrap">
          <Reveal as="h2">The collection</Reveal>
          <p className="hm-lead">Nine hand-painted designs. Swipe to see them all.</p>
        </div>
        <ul className="hm-rail" tabIndex={0} aria-label="Designs">
          {animated.map((design) => (
            <li key={design.id}>
              <a href={design.href} target="_blank" rel="noopener">
                <img src={`/site/${design.id}-1.webp`} alt={`${design.name} opening screen`} loading="lazy" />
                <i>Animated link</i>
                <b>{design.name}</b>
                <span>{design.for}</span>
              </a>
            </li>
          ))}
          {templates.map((template) => (
            <li key={template.id}>
              <Link href={`/pdf/create?template=${template.id}`}>
                <img src={`/art/kankotri/${template.id}-cover.webp`} alt={`${template.name} PDF card`} loading="lazy" />
                <i className="is-pdf">PDF ₹{PDF_PLAN.price}</i>
                <b>{template.name}</b>
                <span>Wedding, engagement</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="hm-type">
        <div className="st-wrap hm-type-grid">
          <Reveal>
            <h2>Type in English. Get Gujarati.</h2>
            <p>
              Not sure how a name looks in Gujarati letters? Type it the way you say it. Our free converter writes it for you, and you can fix any letter.
            </p>
            <ul className="hm-ticks">
              <li>Works on your phone, nothing is sent away</li>
              <li>Knows common names, surnames and places</li>
              <li>Ideas to tap for deity, blessing and dress code</li>
            </ul>
          </Reveal>
          <Reveal>
            <ConverterDemo />
          </Reveal>
        </div>
      </section>

      <section className="hm-steps">
        <div className="st-wrap">
          <Reveal as="h2">Ready in a few minutes</Reveal>
          <ol>
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="st-why">
        <div className="st-wrap">
          <Reveal as="h2">Why families trust {BRAND}</Reveal>
          <ul>
            {reasons.map((reason) => (
              <Reveal as="li" key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {reviews.length > 0 && (
        <section id="love" className="st-love">
          <div className="st-wrap">
            <Reveal as="h2">What families say</Reveal>
            <ul>
              {reviews.map((item, index) => (
                <Reveal as="li" key={index}>
                  {item.sample && <span className="st-sample">Sample, not a real review</span>}
                  <blockquote>“{item.text}”</blockquote>
                  <p>
                    <b>{item.name}</b>, {item.place}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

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
          <p className="st-small">For birthday and baby shower invitations the same prices apply. Only need the PDF? It is ₹{PDF_PLAN.price}.</p>
          <p className="st-actions">
            <Link className="st-button" href="/create">
              Create my invitation
            </Link>
            <Link className="st-button is-quiet" href="/pdf">
              PDF only, ₹{PDF_PLAN.price}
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

      <section className="hm-final">
        <div className="st-wrap">
          <h2>Your invitation can be ready tonight</h2>
          <p>Preview it free. Pay only when every page looks right.</p>
          <p className="st-actions">
            <Link className="st-button" href="/create">
              Create an animated invitation
            </Link>
            <Link className="st-button is-quiet" href="/pdf">
              Make a PDF for ₹{PDF_PLAN.price}
            </Link>
          </p>
        </div>
      </section>

      <footer className="st-foot">
        <div className="st-wrap">
          <p className="st-brand">
            <img src="/site/logo.png" alt={`${BRAND}: Create, Celebrate, Share`} width={220} height={123} />
          </p>
          <p className="st-secure">Pay safely with UPI, cards or net banking through Razorpay. Preview free. No subscription.</p>
          <nav>
            <Link href="/pdf">PDF only, ₹{PDF_PLAN.price}</Link>
            <Link href="/create">Wedding or engagement</Link>
            <Link href="/create/birthday">Birthday</Link>
            <Link href="/create/baby-shower">Baby shower</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
