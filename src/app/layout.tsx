import type { Metadata, Viewport } from 'next';
import {
  Baloo_2,
  Baloo_Bhai_2,
  Hind_Vadodara,
  Lora,
  Marcellus,
  Shrikhand,
  Mukta,
  Nunito,
  Petit_Formal_Script,
  Pinyon_Script,
  Rasa,
  Rozha_One,
  Yatra_One,
} from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

/** Names, written the way a calligrapher would. */
const script = Pinyon_Script({ weight: '400', subsets: ['latin'], variable: '--font-script' });
const body = Marcellus({ weight: '400', subsets: ['latin'], variable: '--font-body' });
const devanagari = Rozha_One({ weight: '400', subsets: ['devanagari'], variable: '--font-devanagari' });

/** Floral Garden's pair. */
const gardenScript = Petit_Formal_Script({ weight: '400', subsets: ['latin'], variable: '--font-garden-script', preload: false });
const garden = Lora({ subsets: ['latin'], variable: '--font-garden', preload: false });

/** Balloon Party's pair. */
const party = Baloo_2({ subsets: ['latin', 'devanagari'], variable: '--font-party', preload: false });
const partyBody = Nunito({ subsets: ['latin'], variable: '--font-party-body', preload: false });

/** Godh Bharai's pair. */
const festive = Yatra_One({ weight: '400', subsets: ['latin', 'devanagari'], variable: '--font-festive', preload: false });
const festiveBody = Mukta({ weight: ['400', '600'], subsets: ['latin', 'devanagari'], variable: '--font-festive-body', preload: false });

/** For Gujarati invitations. */
const gujarati = Rasa({ subsets: ['gujarati', 'latin'], variable: '--font-gu-display', preload: false });
const gujaratiBody = Hind_Vadodara({ weight: ['400', '600'], subsets: ['gujarati', 'latin'], variable: '--font-gu-body', preload: false });
const gujaratiParty = Baloo_Bhai_2({ subsets: ['gujarati', 'latin'], variable: '--font-gu-party', preload: false });

/** The lettering a Gujarati card uses for its big words. */
// Mogra drops letters in words such as લગ્ન; this one keeps them.
const gujaratiCard = Shrikhand({ weight: '400', subsets: ['gujarati', 'latin'], variable: '--font-gu-card', preload: false });

export const metadata: Metadata = {
  title: 'Invitation',
  description: 'You are invited',
  // Private links must not travel to other sites.
  referrer: 'no-referrer',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#17143f',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${body.variable} ${devanagari.variable} ${gardenScript.variable} ${garden.variable} ${party.variable} ${partyBody.variable} ${festive.variable} ${festiveBody.variable} ${gujarati.variable} ${gujaratiBody.variable} ${gujaratiParty.variable} ${gujaratiCard.variable}`}>
      <body>{children}</body>
    </html>
  );
}
