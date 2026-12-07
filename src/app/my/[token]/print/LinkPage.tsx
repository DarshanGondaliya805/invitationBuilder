import QRCode from 'qrcode';
import { copy, findLanguage } from '@/invitations/copy';
import { shortDate } from '@/invitations/format';
import type { Invitation } from '@/invitations/types';

type LinkPageProps = {
  data: Invitation;
  link: string;
  pin: string | null;
  /** The painting behind the card, already written into the page. */
  sky: string;
};

/** The last page of every PDF: where to go, and how to open the animated invitation. */
export const LinkPage = async ({ data, link, pin, sky }: LinkPageProps) => {
  const { venue } = data;
  const language = findLanguage(data.language);
  const t = copy[language];
  const code = await QRCode.toString(link, { type: 'svg', margin: 0, color: { dark: '#4a1220', light: '#0000' } });
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapsQuery)}`;

  return (
    <section className="pr-page pr-last">
      <img className="pr-sky" src={sky} alt="" />
      <div className="pr-card">
        <h3>{venue.name}</h3>
        <p>{venue.address}</p>
        <p>
          <a href={map}>{t.pdf.map}</a>
        </p>
        <div className="pr-code" dangerouslySetInnerHTML={{ __html: code }} />
        <p>{t.pdf.scan}</p>
        <p className="pr-link">
          <a href={link}>{link}</a>
        </p>
        <p className="pr-pin">PIN {pin}</p>
        <p>{t.reply.by(shortDate(data.rsvpBy, language))}</p>
      </div>
    </section>
  );
};
