// Turns the painted originals in art-source/ into the small files the website loads.
// Run: npm run art
import { mkdir, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Both are set for one design at a time.
let SOURCE;
let OUTPUT;
const design = async (name) => {
  SOURCE = new URL(`../art-source/${name}/`, import.meta.url);
  OUTPUT = new URL(`../public/art/${name}/`, import.meta.url);
  await mkdir(OUTPUT, { recursive: true });
};
const report = async () => {
  let total = 0;
  for (const file of await readdir(OUTPUT)) total += (await stat(new URL(file, OUTPUT))).size;
  console.log(`${OUTPUT.pathname.split('/').at(-2)}: ${(total / 1e6).toFixed(2)} MB`);
};
const CLEAR = '#00000000';

const open = (name) => sharp(fileURLToPath(new URL(`${name}.png`, SOURCE)));

const save = (image, name, { width, quality = 82 } = {}) => {
  const sized = width ? image.resize({ width, withoutEnlargement: true }) : image;
  return sized.webp({ quality, alphaQuality: 90, effort: 6 }).toFile(fileURLToPath(new URL(`${name}.webp`, OUTPUT)));
};

/** Cuts one cell out of a sheet, as its own image. */
const cell = async (name, { columns, rows, column, row }) => {
  const { width, height } = await open(name).metadata();
  const w = Math.floor(width / columns);
  const h = Math.floor(height / rows);
  return sharp(await open(name).extract({ left: column * w, top: row * h, width: w, height: h }).png().toBuffer());
};

const trimmed = async (image) =>
  sharp(await image.trim({ background: CLEAR, threshold: 8 }).png().toBuffer());

/** The painter left a pale haze inside the arch. Wipe it, working outward from the middle of the opening. */
const clearOpening = async (image) => {
  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const seen = new Uint8Array(width * height);
  const queue = [Math.floor(height * 0.6) * width + Math.floor(width / 2)];
  seen[queue[0]] = 1;
  while (queue.length) {
    const at = queue.pop();
    const [r, g, b, a] = data.subarray(at * 4, at * 4 + 4);
    const pale = Math.max(r, g, b) - Math.min(r, g, b) < 30;
    if (!(a < 40 || (pale && a < 250))) continue;
    data[at * 4 + 3] = 0;
    const x = at % width;
    for (const next of [at - width, at + width, x > 0 ? at - 1 : -1, x < width - 1 ? at + 1 : -1]) {
      if (next >= 0 && next < width * height && !seen[next]) {
        seen[next] = 1;
        queue.push(next);
      }
    }
  }
  return sharp(data, { raw: info });
};

/** The sheets every design has: twelve ceremonies on two sheets, and four story scenes. */
const sheets = async () => {
  const ceremonies = {
    ceremonies: ['mehndi', 'haldi', 'sangeet', 'wedding', 'reception', 'engagement'],
    'ceremonies-2': ['mandap', 'griha', 'mameru', 'garba', 'jaan', 'dinner'],
  };
  for (const [sheet, names] of Object.entries(ceremonies)) {
    for (const [index, name] of names.entries()) {
      const medallion = await cell(sheet, { columns: 2, rows: 3, column: index % 2, row: Math.floor(index / 2) });
      await save(await trimmed(medallion), `ceremony-${name}`, { width: 460 });
    }
  }
  for (const [sheet, first] of [['story-1', 1], ['story-2', 3]]) {
    await save(await cell(sheet, { columns: 2, rows: 1, column: 0, row: 0 }), `story-${first}`);
    await save(await cell(sheet, { columns: 2, rows: 1, column: 1, row: 0 }), `story-${first + 1}`);
  }
};

/** The painter left a faint veil over the empty parts, which shows as a box on pale pages. */
const clearHaze = async (image) => {
  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) if (data[i] < 64) data[i] = 0;
  return sharp(data, { raw: info });
};

// ---------- Royal Palace ----------

await design('royal-palace');

await save(open('palace-dusk'), 'palace-dusk');
await save(open('palace-night'), 'palace-night');
await save(await cell('doors', { columns: 2, rows: 1, column: 0, row: 0 }), 'door-left');
await save(await cell('doors', { columns: 2, rows: 1, column: 1, row: 0 }), 'door-right');
await save(await clearOpening(open('arch')), 'arch');
await save(await trimmed(open('couple')), 'couple', { width: 760 });
await save(await trimmed(open('florals')), 'florals', { width: 780 });
await save(await trimmed(open('toran')), 'toran', { width: 1200 });
await save(await trimmed(open('elephant')), 'elephant', { width: 760 });

await sheets();
await report();

// ---------- Floral Garden ----------

await design('floral-garden');

await save(open('garden-morning'), 'garden-morning');
await save(open('garden-evening'), 'garden-evening');
await save(await cell('curtain', { columns: 2, rows: 1, column: 0, row: 0 }), 'curtain-left');
await save(await cell('curtain', { columns: 2, rows: 1, column: 1, row: 0 }), 'curtain-right');
await save(await trimmed(await clearHaze(open('canopy'))), 'canopy', { width: 1200 });
await save(await trimmed(open('bouquet')), 'bouquet', { width: 780 });
await save(await trimmed(open('couple')), 'couple', { width: 760 });
await save(await trimmed(await clearHaze(open('swing'))), 'swing', { width: 760 });
await sheets();
await report();


// ---------- Balloon Party (birthday) ----------

await design('balloon-party');

await save(open('sky'), 'sky');
await save(open('evening'), 'evening');
for (const [index, colour] of ['coral', 'sun', 'mint', 'grape', 'sky', 'pink'].entries()) {
  const balloon = await cell('balloons', { columns: 3, rows: 2, column: index % 3, row: Math.floor(index / 3) });
  await save(await trimmed(await clearHaze(balloon)), `balloon-${colour}`, { width: 260 });
}
await save(await trimmed(await clearHaze(open('hot-air'))), 'hot-air', { width: 760 });
await save(await trimmed(await clearHaze(open('friends'))), 'friends', { width: 940 });
await save(await trimmed(await clearHaze(open('cake'))), 'cake', { width: 760 });
await save(await trimmed(await clearHaze(open('bunting'))), 'bunting', { width: 1100 });
await save(await trimmed(await clearHaze(open('gifts'))), 'gifts', { width: 760 });
for (const [sheet, first] of [['story-1', 1], ['story-2', 3]]) {
  await save(await cell(sheet, { columns: 2, rows: 1, column: 0, row: 0 }), `story-${first}`);
  await save(await cell(sheet, { columns: 2, rows: 1, column: 1, row: 0 }), `story-${first + 1}`);
}
await report();

// ---------- Godh Bharai (baby shower) ----------

await design('godh-bharai');

await save(open('courtyard'), 'courtyard');
await save(open('evening'), 'evening');
await save(await trimmed(await clearHaze(open('swing'))), 'swing', { width: 760 });
await save(await trimmed(await clearHaze(open('lap'))), 'lap', { width: 860 });
await save(await trimmed(await clearHaze(open('cradle'))), 'cradle', { width: 700 });
for (const [index, name] of ['coconut', 'fruits', 'ladoos', 'bangles', 'gajra', 'booties'].entries()) {
  const offering = await cell('offerings', { columns: 3, rows: 2, column: index % 3, row: Math.floor(index / 3) });
  await save(await trimmed(await clearHaze(offering)), `offering-${name}`, { width: 260 });
}
for (const [sheet, first] of [['story-1', 1], ['story-2', 3]]) {
  await save(await cell(sheet, { columns: 2, rows: 1, column: 0, row: 0 }), `story-${first}`);
  await save(await cell(sheet, { columns: 2, rows: 1, column: 1, row: 0 }), `story-${first + 1}`);
}
await report();

// ---------- Shared by every wedding ----------

/** The painter used plain white. Make the white that touches the edges see-through. */
const clearWhite = async (image) => {
  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const seen = new Uint8Array(width * height);
  const queue = [0, width - 1, width * (height - 1), width * height - 1];
  for (const at of queue) seen[at] = 1;
  while (queue.length) {
    const at = queue.pop();
    const [r, g, b] = data.subarray(at * 4, at * 4 + 3);
    if (Math.min(r, g, b) < 236) continue;
    data[at * 4 + 3] = 0;
    const x = at % width;
    for (const next of [at - width, at + width, x > 0 ? at - 1 : -1, x < width - 1 ? at + 1 : -1]) {
      if (next >= 0 && next < width * height && !seen[next]) {
        seen[next] = 1;
        queue.push(next);
      }
    }
  }
  return sharp(data, { raw: info });
};

await design('shared');
await save(await trimmed(await clearWhite(open('ganesh'))), 'ganesh', { width: 640 });
await report();

// ---------- Kankotri pages ----------

await design('kankotri');
for (const name of ['royal-cover', 'royal-page', 'floral-cover', 'floral-page', 'bandhani-cover', 'bandhani-page', 'kutch-cover', 'kutch-page', 'pichwai-cover', 'pichwai-page']) await save(open(name), name, { quality: 84 });
await report();

// ---------- Occasion cards (birthday, anniversary, opening ...) ----------

await design('cards');
for (const name of ['milestone', 'golden', 'silver', 'ribbon', 'deco', 'griha', 'satsang', 'party']) await save(open(name), name, { width: 1024, quality: 84 });
await report();
