import type { WeddingInvitation } from './types';

export type Occasion = 'wedding' | 'engagement';

/** The words that change with the occasion, shared by every design. */
const wording = {
  wedding: {
    noun: 'wedding',
    announce: 'are getting married',
    countdown: 'Until our wedding day',
  },
  engagement: {
    noun: 'engagement',
    announce: 'are getting engaged',
    countdown: 'Until we exchange rings',
  },
};

export const occasionOf = (data: Pick<WeddingInvitation, 'occasion'>): Occasion => data.occasion ?? 'wedding';

export const words = (data: Pick<WeddingInvitation, 'occasion'>) => wording[occasionOf(data)];
