// Answers /img/builds/<hero>/<codes>.png with the picture of that build. The dev server uses it as it is; `npm run build`
// bundles it into dist-server/ for the Vercel Function in api/build-image.js.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { catalog } from '../lib/data/catalog';
import { parseImagePath } from './render/imagePath';
import { buildImageSvg, type CellImage, type Sheets } from './render/imageSvg';

const imgFile = (name: string, file: string) => join(process.cwd(), 'public/img', name, file);

/** The indexes and the decoded sheets, kept between requests: decoding a sheet is the slow part. */
async function loadSheets() {
  const load = async <K extends keyof Sheets>(name: K) => {
    const index = JSON.parse(await readFile(imgFile(name, 'index.json'), 'utf8')) as Sheets[K];
    const { data, info } = await sharp(imgFile(name, index.sheet!))
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const raw = { width: info.width, height: info.height, channels: info.channels };
    return { index, size: index.cell!, data, raw };
  };
  const [heroes, gear] = await Promise.all([load('heroes'), load('gear')]);
  return { heroes, gear };
}
let sheets: ReturnType<typeof loadSheets> | undefined;

export default {
  async fetch(request: Request): Promise<Response> {
    const drawn = parseImagePath(catalog, new URL(request.url).pathname);
    if (!drawn) return new Response('No such build', { status: 404 });
    const all = await (sheets ??= loadSheets());
    // An SVG can't embed our WebP sheets here, so each cell is cut out of its sheet as a PNG.
    const cellImage: CellImage = async (name, { col, row }) => {
      const { data, raw, size } = all[name];
      const area = { left: col * size, top: row * size, width: size, height: size };
      const png = await sharp(data, { raw }).extract(area).png().toBuffer();
      return `data:image/png;base64,${png.toString('base64')}`;
    };
    const indexes = { heroes: all.heroes.index, gear: all.gear.index };
    const svg = await buildImageSvg(catalog, drawn, indexes, cellImage);
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    return new Response(new Uint8Array(png), {
      headers: {
        'Content-Type': 'image/png',
        // A build's image only changes with a deployment, which empties Vercel's cache. It keeps an image for 30 days at most.
        'Cache-Control': 'public, max-age=86400',
        'Vercel-CDN-Cache-Control': 'max-age=2592000',
      },
    });
  },
};
