const day = 86_400_000;

export const LINK_DAYS = 60;
export const DRAFT_DAYS = 7;
const DAYS_AFTER_EVENT = 7;

/** A link lives 60 days, or until a week after the celebration when that is later. */
export const linkExpiry = (publishedAt: number, eventAt: string) =>
  Math.max(publishedAt + LINK_DAYS * day, new Date(eventAt).getTime() + DAYS_AFTER_EVENT * day);

export const draftExpiry = (now: number) => now + DRAFT_DAYS * day;
