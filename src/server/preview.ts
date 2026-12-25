// Serves the page for every path but /, with the link preview of the hero, build or shared collection it opens.
// `npm run build` bundles it, together with the built index.html, into dist-server/ for the Vercel Function in api/preview.js.
import html from '../../dist/index.html?raw';
import { catalog } from '../lib/data/catalog';
import { previewFor, withPreview } from './render/previewTags';

export default {
  fetch(request: Request): Response {
    const { origin, pathname } = new URL(request.url);
    const preview = previewFor(catalog, pathname);
    return new Response(preview ? withPreview(html, preview, origin) : html, {
      status: preview ? 200 : 404,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        // A path's page only changes with a deployment, which empties Vercel's cache. It keeps a page for 30 days at most.
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Vercel-CDN-Cache-Control': 'max-age=2592000',
      },
    });
  },
};
