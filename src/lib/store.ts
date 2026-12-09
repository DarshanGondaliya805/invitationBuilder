import 'server-only';
import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { hostsFirst } from '@/invitations/kankotri';
import { isBirthday, isOccasionCard, isWedding, mainTime, type Invitation } from '@/invitations/types';
import { draftExpiry, linkExpiry } from './expiry';

/** Set DATA_DIR on a server where saved files must live outside the app folder. */
export const dataDir = process.env.DATA_DIR ?? path.join(process.cwd(), 'data');
export const photoDir = (id: string) => path.join(dataDir, 'photos', id);

export type StoredInvitation = {
  id: string;
  /** The customer's private key: whoever holds it can edit. */
  token: string;
  /** Null until the customer creates the link. */
  slug: string | null;
  pin: string | null;
  data: Invitation;
  expiresAt: number;
  /** The paid plan. Null before payment. */
  plan: string | null;
};

/** Kept after the invitation is gone: these are the sales records. */
export type Order = { id: string; invitationId: string; plan: string; amount: number; paymentId: string | null };

export type Reply = { name: string; coming: boolean; guests: number; at: number };

type Row = Omit<StoredInvitation, 'data' | 'expiresAt'> & { data: string; expires_at: number };

const open = () => {
  mkdirSync(dataDir, { recursive: true });
  const db = new DatabaseSync(path.join(dataDir, 'invitations.db'));
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS invitations (
      id TEXT PRIMARY KEY, token TEXT NOT NULL UNIQUE, slug TEXT UNIQUE, pin TEXT,
      data TEXT NOT NULL, expires_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS replies (
      invitation_id TEXT NOT NULL, name TEXT NOT NULL, coming INTEGER NOT NULL,
      guests INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (invitation_id, name)
    );
    CREATE TABLE IF NOT EXISTS attempts (key TEXT NOT NULL, at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS attempts_key ON attempts (key, at);
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY, invitationId TEXT NOT NULL, plan TEXT NOT NULL, amount INTEGER NOT NULL,
      paymentId TEXT, createdAt INTEGER NOT NULL, paidAt INTEGER
    );
  `);
  const columns = db.prepare('PRAGMA table_info(invitations)').all() as { name: string }[];
  if (!columns.some((column) => column.name === 'plan')) db.exec('ALTER TABLE invitations ADD COLUMN plan TEXT');
  return db;
};

// One connection, kept across development reloads.
const shared = globalThis as { invitationDb?: DatabaseSync };
const db = () => (shared.invitationDb ??= open());

const read = (row: unknown): StoredInvitation | null => {
  if (!row) return null;
  const { data, expires_at, ...rest } = row as Row;
  return { ...rest, data: JSON.parse(data), expiresAt: expires_at };
};

export const isExpired = (invitation: StoredInvitation) => invitation.expiresAt < Date.now();

export const findByToken = (token: string) =>
  read(db().prepare('SELECT * FROM invitations WHERE token = ?').get(token));

export const findBySlug = (slug: string) => read(db().prepare('SELECT * FROM invitations WHERE slug = ?').get(slug));

export const findById = (id: string) => read(db().prepare('SELECT * FROM invitations WHERE id = ?').get(id));

/** Expired invitations are removed with their photos and replies. */
export const purgeExpired = () => {
  const now = Date.now();
  const gone = db().prepare('SELECT id FROM invitations WHERE expires_at < ?').all(now) as { id: string }[];
  for (const { id } of gone) {
    db().prepare('DELETE FROM replies WHERE invitation_id = ?').run(id);
    db().prepare('DELETE FROM invitations WHERE id = ?').run(id);
    rmSync(photoDir(id), { recursive: true, force: true });
  }
  db().prepare('DELETE FROM attempts WHERE at < ?').run(now - 86_400_000);
};

export const newId = () => randomBytes(9).toString('hex');

export const createDraft = (id: string, data: Invitation) => {
  const token = randomBytes(18).toString('base64url');
  db()
    .prepare('INSERT INTO invitations (id, token, data, expires_at) VALUES (?, ?, ?, ?)')
    .run(id, token, JSON.stringify(data), draftExpiry(Date.now()));
  return token;
};

export const updateData = ({ id, slug, expiresAt }: StoredInvitation, data: Invitation) => {
  // A later date moves the expiry out, but editing never shortens a paid link.
  const next = slug ? Math.max(expiresAt, linkExpiry(0, mainTime(data))) : draftExpiry(Date.now());
  db().prepare('UPDATE invitations SET data = ?, expires_at = ? WHERE id = ?').run(JSON.stringify(data), next, id);
};

const slugPart = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 20);

export const publish = (invitation: StoredInvitation, plan: string) => {
  if (invitation.slug) return;
  const { data } = invitation;
  const names = isWedding(data)
    ? [hostsFirst(data).bride.name, hostsFirst(data).groom.name]
    : isOccasionCard(data)
      ? [data.title, data.category]
      : isBirthday(data)
        ? [data.child, 'birthday']
        : [data.mother, 'baby shower'];
  const words = names.map(slugPart).filter(Boolean).join('-') || 'invitation';
  db()
    .prepare('UPDATE invitations SET slug = ?, pin = ?, expires_at = ?, plan = ? WHERE id = ? AND slug IS NULL')
    .run(
      `${words}-${randomBytes(3).toString('hex')}`,
      String(randomInt(0, 1_000_000)).padStart(6, '0'),
      linkExpiry(Date.now(), mainTime(data)),
      plan,
      invitation.id,
    );
};

// ---------- orders ----------

export const addOrder = ({ id, invitationId, plan, amount }: Omit<Order, 'paymentId'>) => {
  db()
    .prepare('INSERT INTO orders (id, invitationId, plan, amount, createdAt) VALUES (?, ?, ?, ?, ?)')
    .run(id, invitationId, plan, amount, Date.now());
};

export const findOrder = (id: string) =>
  (db().prepare('SELECT id, invitationId, plan, amount, paymentId FROM orders WHERE id = ?').get(id) ?? null) as
    | Order
    | null;

export const markPaid = (orderId: string, paymentId: string) => {
  db()
    .prepare('UPDATE orders SET paymentId = ?, paidAt = ? WHERE id = ? AND paidAt IS NULL')
    .run(paymentId, Date.now(), orderId);
};

// ---------- guests ----------

const secret = () => {
  const file = path.join(dataDir, 'secret');
  mkdirSync(dataDir, { recursive: true });
  if (!existsSync(file)) writeFileSync(file, randomBytes(32).toString('hex'), { mode: 0o600 });
  return readFileSync(file, 'utf8');
};

const sign = (text: string) => createHmac('sha256', secret()).update(text).digest('base64url');

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Proof, kept in the guest's browser, that they once typed the right PIN. */
export const guestPass = ({ id, pin }: StoredInvitation) => sign(`${id}:${pin}`);

export const isGuestPass = (invitation: StoredInvitation, pass: string | undefined) =>
  Boolean(pass) && same(pass!, guestPass(invitation));

const WINDOW = 15 * 60_000;
const TRIES_PER_GUEST = 5;
/** Caps guessing even when someone changes their address on every try. */
const TRIES_PER_INVITATION = 60;

const count = (key: string, since: number) =>
  (db().prepare('SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?').get(key, since) as { n: number }).n;

export const checkPin = (invitation: StoredInvitation, typed: string, guest: string): 'ok' | 'wrong' | 'locked' => {
  const now = Date.now();
  const one = `${invitation.id}:${guest}`;
  if (count(one, now - WINDOW) >= TRIES_PER_GUEST || count(invitation.id, now - 3_600_000) >= TRIES_PER_INVITATION) {
    return 'locked';
  }
  if (same(typed, invitation.pin ?? '')) return 'ok';
  const insert = db().prepare('INSERT INTO attempts (key, at) VALUES (?, ?)');
  insert.run(one, now);
  insert.run(invitation.id, now);
  return 'wrong';
};

const MAX_REPLIES = 1000;

/** A guest who replies again under the same name replaces their earlier reply. */
export const saveReply = (id: string, { name, coming, guests }: Omit<Reply, 'at'>) => {
  const { n } = db().prepare('SELECT COUNT(*) AS n FROM replies WHERE invitation_id = ?').get(id) as { n: number };
  if (n >= MAX_REPLIES) return;
  db()
    .prepare('INSERT OR REPLACE INTO replies (invitation_id, name, coming, guests, at) VALUES (?, ?, ?, ?, ?)')
    .run(id, name, coming ? 1 : 0, guests, Date.now());
};

export const replies = (id: string) =>
  (
    db().prepare('SELECT name, coming, guests, at FROM replies WHERE invitation_id = ? ORDER BY at DESC').all(id) as {
      name: string;
      coming: number;
      guests: number;
      at: number;
    }[]
  ).map((row): Reply => ({ ...row, coming: row.coming === 1 }));
