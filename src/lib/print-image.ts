import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { photoDir } from './store';

const fileOf = (src: string) => {
  const [, folder, id, file] = src.split('/');
  return folder === 'photos' ? path.join(photoDir(id), file) : path.join(process.cwd(), 'public', src);
};

/**
 * An image sized for the page and written into it. JPEG goes into the PDF as it is, while
 * other formats are unpacked and make the file many times bigger, so only art that really
 * needs to be see-through is left as PNG.
 */
export const printImage = async (src: string, width: number, { background = '#fbf0da', seeThrough = false } = {}) => {
  // Read into memory first: given a path, sharp keeps the file locked on Windows.
  const image = sharp(await readFile(fileOf(src))).resize({ width, withoutEnlargement: true });
  const picture = seeThrough
    ? await image.png().toBuffer()
    : await image.flatten({ background }).jpeg({ quality: 86 }).toBuffer();
  return `data:image/${seeThrough ? 'png' : 'jpeg'};base64,${picture.toString('base64')}`;
};
