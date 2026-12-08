import 'server-only';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

/** The PDF is printed by a Chrome or Edge already on the computer. Set BROWSER_PATH if it lives elsewhere. */
const browsers = [
  process.env.BROWSER_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];

/**
 * Runs inside the print page. A family that fills in everything gets smaller type instead of
 * cut-off lines, and spare room at the bottom of a page gets its painting.
 */
const fitPages = () => {
  for (const box of document.querySelectorAll<HTMLElement>('.kt-fit')) {
    const words = box.querySelector<HTMLElement>('.kt-flow')!;
    const height = () => words.getBoundingClientRect().height;
    for (let zoom = 1; zoom > 0.5 && height() > box.clientHeight; zoom -= 0.02) words.style.zoom = String(zoom);

    const painting = box.querySelector<HTMLElement>('.kt-fill');
    if (!painting) continue;
    const room = box.clientHeight - height() - 14;
    if (room > 110) painting.style.height = `${Math.min(room, 310)}px`;
    else painting.remove();
  }
};

const print = async (url: string) => {
  const executablePath = browsers.find((path) => path && existsSync(path));
  if (!executablePath) throw new Error('No Chrome or Edge found. Set BROWSER_PATH.');
  const browser = await puppeteer.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage();
    const response = await page.goto(url, { waitUntil: 'networkidle0', timeout: 45_000 });
    if (!response?.ok()) throw new Error(`Print page answered ${response?.status()}`);
    await page.evaluate(async () => {
      await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
      await document.fonts.ready;
    });
    await page.evaluate(fitPages);
    return await page.pdf({ printBackground: true, preferCSSPageSize: true });
  } finally {
    await browser.close();
  }
};

// One browser at a time keeps a small server from running out of memory.
let queue: Promise<unknown> = Promise.resolve();

export const printPdf = (url: string) => {
  const job = queue.then(() => print(url));
  queue = job.catch(() => {});
  return job;
};
