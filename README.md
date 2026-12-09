# Invitation builder

Customers fill in a simple form, pay once, and get an animated web invitation (opened with a link and PIN) plus a PDF.

## Run the demo

```
npm install
npm run dev
```

Open http://localhost:3210. A phone on the same Wi-Fi can open `http://<this-PC-IP>:3210`.

## Pages

| Address | Who it is for |
|---|---|
| `/` | Sample invitation |
| `/sample/royal-palace`, `/sample/floral-garden`, `/sample/balloon-party`, `/sample/godh-bharai` | Samples of each design |
| `/create/birthday` | The birthday form (children, ages 1 to 10) |
| `/create/baby-shower` | The baby shower form (Godh Bharai, Shrimant) |
| `/create` | Customer: fill in details |
| `/my/<private key>` | Customer: preview, create link, change details, read replies |
| `/i/<name>` | Guests: PIN, then the invitation |
| `/my/<private key>/pdf` | Customer: download the PDF (after payment) |

Customer data and photos are saved in `data/` (SQLite and image files). Back that folder up.

## Payment

Without keys, `npm run dev` is in practice mode: the pay button creates the link and takes no money.
To take payments, copy `.env.example` to `.env.local`, add your Razorpay keys and restart.
Keep automatic capture on in the Razorpay dashboard.

Plan contents are set in `src/lib/plans.ts`. Sales are kept in the `orders` table, even after an invitation expires.

## PDF

The PDF is printed from `/my/<private key>/print` by Chrome or Edge on the same computer as the site,
so the host must be a server with a browser and a disk that keeps files (a VPS, not serverless hosting).

## Product decisions so far

- Occasions: wedding, engagement, reception, birthday, baby shower
- 5 to 6 designs
- One-time payment: ₹99, ₹199, ₹299 (plan contents follow the first proposal; change if wanted)
- Link lives 60 days (proposed: or until 7 days after the event, whichever is later)
- Languages: not decided (demo is English)

## Where things are

| Path | What it holds |
|---|---|
| `src/invitations/types.ts` | The details a customer fills in. Designs only read from this. |
| `src/invitations/sample-wedding.ts` | Made-up couple used by the demo |
| `src/invitations/royal-palace/` | First design: doors, arches, lanterns, fireworks |
| `src/invitations/floral-garden/` | Second design: flower curtain, story vine, swing, fireflies |
| `src/invitations/balloon-party/` | Birthday design: wall of balloons, hot-air balloon, cake with candles |
| `src/invitations/godh-bharai/` | Baby shower design: flower curtain, swing, filling the lap, cradle |
| `src/invitations/shared/` | Petals, music, countdown and reply, used by every design |
| `src/invitations/designs.ts` | The list of designs the form offers |
| `art-source/` | Original paintings (PNG), made with Figma AI image generation |
| `public/art/` | Small copies the website loads |
| `scripts/build-art.mjs` | Makes the small copies from the originals: `npm run art` |

## Build plan

1. Wedding design demo with painted artwork (done)
2. Form, preview, PIN link, expiry, replies (done, English only)
3. Payment and PDF (done; real Razorpay checkout not yet tried, needs your keys)
4. Other designs and admin panel (3 designs done: two for wedding and engagement, one for birthdays, one for baby showers)
5. Go live

## Languages

A customer picks English, Gujarati or Hindi on the form. The invitation, PIN page, PDF and
WhatsApp message use that language. The form and the owner page stay in English.

- All fixed wording is in `src/invitations/copy.ts`. Correct a sentence there and every design uses it.
- Names and the customer's own words are shown exactly as typed (nothing is translated).
- Samples: add `?lang=gu` or `?lang=hi`, for example `/sample/royal-palace?lang=gu`.
- Never split a Gujarati or Hindi word into letters in an animation; the vowel marks break apart.

## Shared effects

`src/invitations/shared/` holds the pieces all designs use: word-by-word headings (`Words`),
scratch-to-see date (`ScratchDate`), rolling countdown (`Roll`), drifting lights (`Glow`),
drawn mandalas, wreaths and rays (`Ornament`), shaped section borders (`Edge`), tilt depth
(`useDepth`) and the leaning photo strip (`useCoverflow`).

## Website

`/` is the public home page (`src/app/page.tsx`, pieces in `src/components/site/`).

- The website's name is one constant in `src/lib/brand.ts`.
- Prices and what each plan includes come from `src/lib/plans.ts`.
- The pictures in `public/site/` are screenshots of the samples and of a sample PDF. Take new
  ones after changing how a design or the PDF looks.

## Kankotri PDF

Wedding and engagement PDFs are laid out by `src/app/my/[token]/print/Kankotri.tsx`.

- Each design has two full-page paintings (front and inside) in `art-source/kankotri/`.
  The animated invitation shows the same two as scenes (`src/invitations/shared/KankotriScenes.tsx`).
- "Whose family is inviting?" decides which name comes first, on the PDF and the web
  invitation (`src/invitations/kankotri.ts`). Cards saved before this choice stay bride first.
- The painted card is the first screen behind the doors. The old first screens and card scenes
  (`royal-palace/scenes/Hero.tsx` and `Invitation.tsx`, `floral-garden/Hero.tsx` and `Card.tsx`)
  are no longer used.
- The page before the link page is the whole card on one red-and-cream sheet
  (`ClassicSheet.tsx`), for families who print a single page.
- Gujarati big words use the Shrikhand font. Check joined letters (લગ્ન) before changing it.
- Everything in the form's "Kankotri details" is optional and only filled lines are printed.
- Clearing the blessing line removes Ganesha and the shloka, for families who do not use them.
- Before printing, a page with too many lines is shrunk to fit (`fitPages` in `src/lib/pdf.ts`).
- All twelve ceremonies have their own picture in each wedding design (`ceremonies.png` and
  `ceremonies-2.png` in `art-source/`).

## Second service: PDF only (₹79)

A separate, simpler product for customers who only want the PDF. No link, no PIN, nothing hosted.

- Pages: `/pdf` (front page), `/pdf/create` (form), `/pdf/[token]` (preview with mark, pay, download), `/pdf/[token]/edit`.
- The saved card has `data.pdf` (`template`, `ink`, `pages`). `isPdfOnly()` in `src/lib/plans.ts` tells it apart;
  the price lives in `PDF_PLAN` there and `startPayment` forces it, so the page cannot change the price.
- Five painted templates (`templates` in `src/invitations/kankotri.ts`): royal, floral, bandhani, kutch, pichwai.
  Paintings are in `art-source/kankotri/`; run `npm run art` after changing them. Text boxes per painting are in `kankotri.css`.
- Before payment `/my/[token]/print?preview=1` shows every page with a mark; the download route needs a paid card.
  The last page's QR code opens the venue map instead of an invitation link.
- Typing help: `src/lib/suggest.ts` (tap-to-use ideas) and `src/lib/translit.ts` (free English to Gujarati/Hindi,
  offline, in the browser). It has a word list of names, surnames and places plus a letter-by-letter fallback.
  Always tell customers to check the spelling. Add more words to `common` in `translit.ts`.

### Photo edition (₹99)

`/pdf/create?edition=photo` is the PDF with the couple's own photos. The form adds a couple photo, a bride photo and a groom photo, a shape (arch, round, rounded square) and a Ganesha on/off tick. Photos are saved like gallery photos and printed on their own painted page (`kt-portrait` in `kankotri.css`). The price comes from `PHOTO_PLAN` in `src/lib/plans.ts` and is set on the server by `pdfPlanOf`.

### Occasion cards (₹29)

`/cards` is the storefront for small one or two page PDF cards: birthday, anniversary, shop opening, griha pravesh, baby, puja and party. The categories, the 13 designs, their words in English, Gujarati and Hindi, and their colours are all in `src/invitations/cards.ts`. The price is `CARD_PLAN` in `src/lib/plans.ts`. The card is drawn by `src/app/my/[token]/print/CardPages.tsx` and `cards.css`. The pictures on the storefront are screenshots of `/cards/sample/<design>`; run the same page through the print fit script when a design changes. The eight new paintings live in `art-source/cards` and are built by `npm run art`.
