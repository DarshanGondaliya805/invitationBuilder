/**
 * What a visitor tried on the home page, carried to the form. It stays in their own browser,
 * so names never appear in a web address.
 */
export const DRAFT_KEY = 'invitation-draft';

export type Draft = { language: string; bride: string; groom: string };

/** The visitor's invitations made on this device. */
export const OWNED_KEY = 'my-invitation';
