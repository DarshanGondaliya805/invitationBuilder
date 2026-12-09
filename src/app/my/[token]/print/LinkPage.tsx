import QRCode from 'qrcode';
import { copy, findLanguage } from '@/invitations/copy';
import { shortDate } from '@/invitations/format';
import type { FamilyCard, Invitation } from '@/invitations/types';

type LinkPageProps = {
  data: Invitation;
  link: string;
  pin: string | null;
  /** The painting behind the card, already written into the page. */
  sky: string;
  /** The painting has its own clear arch, so the words need no card of their own. */
  painted?: boolean;
  /** A PDF-only card has no animated invitation: the code opens the map instead. */
  mapCode?: boolean;
  /** A few family lines that were too short for a page of their own. */
  family?: FamilyCard;
};

/** The last page of every PDF: where to go, and how to open the animated invitation. */
export const LinkPage = async ({ data, link, pin, sky, painted, mapCode, family }: LinkPageProps) => {
  const { venue } = data;
  const language = findLanguage(data.language);
  const t = copy[language];
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapsQuery)}`;
  const code = await QRCode.toString(mapCode ? map : link, { type: 'svg', margin: 0, color: { dark: '#4a1220', light: '#0000' } });

  const words = (
    <>
      <h3 className="kt-venue">{venue.name}</h3>
      <p>{venue.address}</p>
      {family?.inviters && (
        <p className="kt-extra">
          <b>{t.card.inviters}:</b> {family.inviters.join(', ')}
        </p>
      )}
      {family?.contacts && (
        <p className="kt-extra">
          <b>{t.card.contacts}:</b> {family.contacts.join(', ')}
        </p>
      )}
      <p>
        <a href={map}>{t.pdf.map}</a>
      </p>
      <div className="pr-code" dangerouslySetInnerHTML={{ __html: code }} />
      <p>{mapCode ? t.pdf.scanMap : t.pdf.scan}</p>
      {!mapCode && (
        <>
          <p className="pr-link">
            <a href={link}>{link}</a>
          </p>
          <p className="pr-pin">PIN {pin}</p>
        </>
      )}
      <p>{t.reply.by(shortDate(data.rsvpBy, language))}</p>
    </>
  );

  return (
    <section className={painted ? 'pr-page kt-painted kt-cover' : 'pr-page pr-last'}>
      <img className="pr-sky" src={sky} alt="" />
      {painted ? (
        <div className="kt-fit">
          <div className="kt-flow">{words}</div>
        </div>
      ) : (
        <div className="pr-card">{words}</div>
      )}
    </section>
  );
};
