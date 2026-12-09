import 'server-only';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { fitPages } from './fit';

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
