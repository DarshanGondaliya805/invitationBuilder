import type { CSSProperties } from 'react';
import QRCode from 'qrcode';
import { findLanguage, copy } from '@/invitations/copy';
import { findCategory, findTemplate, labels } from '@/invitations/cards';
import { clockTime, longDate, shortDate } from '@/invitations/format';
import { Divider } from '@/invitations/shared/Divider';
import type { OccasionCard } from '@/invitations/types';
import { printImage } from '@/lib/print-image';

/** "5:00 pm: Cake cutting" becomes a time and a line, when it is written that way. */
const split = (line: string) => {
  const found = line.match(/^(\d{1,2}(?:[:.]\d{2})?\s*(?:am|pm|AM|PM|a\.m\.|p\.m\.)?)\s*[:\-–]\s*(.+)$/);
  return found && /\d/.test(found[1]) ? { when: found[1].trim(), text: found[2].trim() } : { when: '', text: line };
};

type CardPagesProps = { data: OccasionCard; preview?: boolean };

/** One or two A5 pages for a birthday, anniversary, opening, housewarming, puja or party. */
export const CardPages = async ({ data, preview }: CardPagesProps) => {
  const language = findLanguage(data.language);
  const t = copy[language];
  const template = findTemplate(data.template);
  const category = findCategory(data.category)!;
  const painting = await printImage(template.painting, 1024);
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.venue.mapsQuery)}`;
  const code = data.page2
    ? await QRCode.toString(map, { type: 'svg', margin: 0, color: { dark: template.deep, light: '#0000' } })
    : '';

  const style = {
    '--cd-deep': template.deep,
    '--cd-ink': template.ink,
    '--cd-accent': template.accent,
    '--cd-length': Math.max(data.title.length, 6),
  } as CSSProperties;

  const page = (children: React.ReactNode) => (
    <section className="pr-page cd-page">
      <img className="pr-sky" src={painting} alt="" />
      {template.panel && <div className="cd-panel" style={{ inset: template.inset }} />}
      <div className="kt-fit" style={{ inset: template.inset }}>
        <div className="kt-flow">{children}</div>
      </div>
    </section>
  );

  const special = category.special;
  const time = clockTime(data.startsAt, language);
  const heading = (
    <>
      <p className="cd-invite">{template.invite[language]}</p>
      <h3 className="cd-headline">{template.headline[language]}</h3>
      <Divider className="cd-divider" />
    </>
  );

  return (
    <main lang={language} className={`pr cd cd-${template.tone}${preview ? ' pr-preview' : ''}`} style={style}>
      {page(
        <>
          {heading}
          <h1 className="cd-title">{data.title}</h1>
          {data.detail && <p className="cd-detail">{data.detail}</p>}
          {data.message && <p className="cd-message">{data.message}</p>}
          <div className="cd-when">
            <div>
              <small>{labels.date[language]}</small>
              <b>{longDate(data.startsAt, language)}</b>
            </div>
            <div>
              <small>{labels.time[language]}</small>
              <b>{time}</b>
            </div>
          </div>
          <div className="cd-where">
            <small>{labels.venue[language]}</small>
            <b>{data.venue.name}</b>
            <p>
              {data.venue.address}
              {data.city && !data.venue.address.toLowerCase().includes(data.city.toLowerCase()) ? `, ${data.city}` : ''}
            </p>
          </div>
          {special && data.special && (
            <p className="cd-special">
              <b>{special.label[language]}:</b> {data.special}
            </p>
          )}
          {data.dressCode && <p className="cd-special">{t.dressCode(data.dressCode)}</p>}
          {data.hosts && (
            <p className="cd-hosts">
              <b>{labels.hosts[language]}:</b> {data.hosts}
            </p>
          )}
          {!data.page2 && data.contacts.length > 0 && (
            <p className="cd-contacts">
              <b>{labels.contact[language]}:</b> {data.contacts.join(', ')}
            </p>
          )}
        </>,
      )}
      {data.page2 &&
        page(
          <>
            <h3 className="cd-headline">{data.title}</h3>
            <Divider className="cd-divider" />
            {data.schedule.length > 0 && (
              <>
                <h4 className="cd-sub">{labels.programme[language]}</h4>
                <ul className="cd-schedule">
                  {data.schedule.map((line) => {
                    const { when, text } = split(line);
                    return (
                      <li key={line}>
                        {when && <b>{when}</b>}
                        <span>{text}</span>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
            <div className="cd-map">
              <div className="cd-code" dangerouslySetInnerHTML={{ __html: code }} />
              <p>{t.pdf.scanMap}</p>
            </div>
            {data.contacts.length > 0 && (
              <p className="cd-contacts">
                <b>{labels.contact[language]}:</b> {data.contacts.join(', ')}
              </p>
            )}
            <p className="cd-reply">{t.reply.by(shortDate(data.rsvpBy, language))}</p>
          </>,
        )}
    </main>
  );
};
