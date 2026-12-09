import type { Metadata } from 'next';
import Link from 'next/link';
import { Resume } from '@/components/site/Resume';
import { Reveal } from '@/components/site/Reveal';
import { templates } from '@/invitations/kankotri';
import { BRAND } from '@/lib/brand';
import { LINK_DAYS } from '@/lib/expiry';
import { PDF_PLAN, PHOTO_PLAN } from '@/lib/plans';
import '@/components/site/site.css';
import './pdf-landing.css';

export const metadata: Metadata = {
  title: `Gujarati wedding card PDF for ₹${PDF_PLAN.price} | ${BRAND}`,
  description: `Make a painted Gujarati wedding or engagement card as a PDF. Five designs, Gujarati, Hindi or English, free English-to-Gujarati typing help. ₹${PDF_PLAN.price} for each PDF.`,
  robots: { index: true, follow: true },
};

const choices = [
  'Five painted cards: palace, garden, bandhani, Kutch and Pichwai',
  'Colour of the big words, and which pages to print',
  'Gujarati, Hindi or English',
  'Ganesha, shloka and family goddess',
  'Both families with grandparents, village and mosal',
  'Every ceremony with its own picture and place',
  'Nimantrak, tahuko, phone numbers and photos',
  'A map code for the venue',
];

const steps = [
  { title: 'Pick a card', text: 'Choose one of five painted designs and a colour for the names.' },
  { title: 'Type your details', text: 'Each box tells you what to write. Tap an idea, or type in English and change it to Gujarati.' },
  { title: 'Look, then pay', text: `See every page with a preview mark. Pay ₹${PDF_PLAN.price} and download the PDF.` },
];

const questions = [
  { q: 'What do I get?', a: 'One print-ready PDF in A5 size. Send it on WhatsApp or take it to a printer.' },
  {
    q: 'How does the Gujarati converter work?',
    a: 'Type names in English letters, for example “Rajesh Patel”, and tap the button. It gives you Gujarati or Hindi. It is free, it works on your phone, and you can fix any letter by typing over it.',
  },
  { q: 'Can I see it before paying?', a: 'Yes. Every page is shown with a preview mark. You pay only when you are happy.' },
  { q: 'Can I change details after paying?', a: `Yes. For ${LINK_DAYS} days you can change a detail and download the PDF again at no cost.` },
  { q: 'Do I also get an animated link?', a: 'No. This service is only the PDF. For an animated invitation with a link and PIN, use our first service.' },
  { q: 'Wedding or engagement?', a: 'Both. A reception card and other occasions are not part of this service yet.' },
];

export default function PdfLandingPage() {
  return (
    <main className="st sp">
      <header className="st-top">
        <div className="st-wrap">
          <Link className="st-brand" href="/">
            <img src="/site/logo-wordmark.png" alt={BRAND} width={116} height={46} />
          </Link>
          <nav>
            <Link href="/">Animated invitations</Link>
            <a href="#cards">Cards</a>
            <a href="#photo">Photo edition</a>
            <Resume />
            <Link className="st-button is-small" href="/pdf/create">
              Make a PDF
            </Link>
          </nav>
        </div>
      </header>

      <section className="sp-hero">
        <div className="st-wrap sp-hero-grid">
          <div>
            <h1>Your Gujarati wedding card as a PDF, for ₹{PDF_PLAN.price}</h1>
            <p>
              Pick a painted card, type your details with help on every line, and download a print-ready PDF in Gujarati, Hindi or English.
            </p>
            <p className="st-actions">
              <Link className="st-button" href="/pdf/create">
                Make my PDF
              </Link>
              <a className="st-button is-quiet" href="#cards">
                See the five cards
              </a>
            </p>
            <p className="st-small">Wedding and engagement cards. One payment for each PDF. No other cost.</p>
          </div>
          <div className="sp-fan" aria-hidden="true">
            <img src="/art/kankotri/bandhani-cover.webp" alt="" width={300} height={450} />
            <img src="/art/kankotri/pichwai-cover.webp" alt="" width={300} height={450} />
            <img src="/art/kankotri/kutch-cover.webp" alt="" width={300} height={450} />
          </div>
        </div>
      </section>

      <section id="cards" className="sp-cards">
        <div className="st-wrap">
          <Reveal as="h2">Five painted cards</Reveal>
          <ul>
            {templates.map((template) => (
              <Reveal as="li" key={template.id}>
                <Link href={`/pdf/create?template=${template.id}`} className="sp-pair">
                  <img src={`/art/kankotri/${template.id}-cover.webp`} alt={`${template.name} front page`} loading="lazy" />
                  <img src={`/art/kankotri/${template.id}-page.webp`} alt="" loading="lazy" />
                </Link>
                <h3>{template.name}</h3>
                <p>{template.hint}</p>
                <Link className="st-button is-small" href={`/pdf/create?template=${template.id}`}>
                  Use this card
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="photo" className="sp-photo">
        <div className="st-wrap sp-photo-grid">
          <Reveal className="sp-photo-art">
            <div aria-hidden="true">
              <img src="/art/kankotri/kutch-page.webp" alt="" loading="lazy" />
              <i className="is-bride">Bride</i>
              <i className="is-groom">Groom</i>
              <b>Your photos here</b>
            </div>
          </Reveal>
          <Reveal>
            <h2>Photo edition, ₹{PHOTO_PLAN.price}</h2>
            <p>Put your own faces on the card. Upload a couple photo, or one photo each for the bride and the groom. They get a full page on the painted card.</p>
            <ul className="sp-list">
              <li>A page just for your photos, in the same painting</li>
              <li>Choose an arch, a circle or a rounded square</li>
              <li>Photos are cut around the face for you</li>
              <li>Show or hide Ganesha on the front</li>
              <li>Everything else is the same as the ₹{PDF_PLAN.price} PDF</li>
            </ul>
            <p className="st-actions">
              <Link className="st-button" href="/pdf/create?edition=photo">
                Make a photo PDF for ₹{PHOTO_PLAN.price}
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sp-type">
        <div className="st-wrap sp-type-grid">
          <Reveal>
            <h2>Type in English. Get Gujarati.</h2>
            <p>
              Not sure how to write a name in Gujarati letters? Type it as you say it. One tap changes it, and you can fix any letter after.
            </p>
            <ul className="sp-demo">
              <li>
                <span>Rajesh Patel</span>
                <b lang="gu">રાજેશ પટેલ</b>
              </li>
              <li>
                <span>Kavitaben Mehta</span>
                <b lang="gu">કવિતાબેન મહેતા</b>
              </li>
              <li>
                <span>Hardik Sharma</span>
                <b lang="hi">हार्दिक शर्मा</b>
              </li>
            </ul>
          </Reveal>
          <Reveal>
            <h3>Every box helps you</h3>
            <p>Each line says what to write. Tap an idea for the family goddess, the blessing line, the dress code or the children’s line. Free, and nothing you type leaves your phone while converting.</p>
            <ul className="sp-list">
              {choices.map((choice) => (
                <li key={choice}>{choice}</li>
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

      <section className="sp-price">
        <div className="st-wrap">
          <Reveal as="h2">Two prices</Reveal>
          <div className="sp-price-cards">
          <div className="sp-price-card">
            <p className="st-rupees">₹{PDF_PLAN.price}</p>
            <p>for each PDF invitation</p>
            <Link className="st-button" href="/pdf/create">
              Make my PDF
            </Link>
          </div>
          <div className="sp-price-card is-photo">
            <p className="st-rupees">₹{PHOTO_PLAN.price}</p>
            <p>photo edition, with your own photos</p>
            <Link className="st-button" href="/pdf/create?edition=photo">
              Make a photo PDF
            </Link>
          </div>
          </div>
          <p className="st-small sp-more">
            Want a link with animation, music and a PIN for your guests? <Link href="/create">Make an animated invitation</Link> from ₹99.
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
          <nav>
            <Link href="/">Home</Link>
            <Link href="/pdf/create">Make a PDF</Link>
            <Link href="/create">Animated invitation</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
