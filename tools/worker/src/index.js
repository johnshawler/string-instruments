// Forwards johnshawler.com/strings/<slides> (for example /strings/2-9) to the compiled page in the
// johnshawler/string-instruments repository, published by GitHub Pages at
// johnshawler.github.io/string-instruments/bell/<slides>/. Each page is self-contained, so it can be served from
// this address unchanged. Any other /strings/ path is passed through untouched.
const UPSTREAM = 'https://johnshawler.github.io/string-instruments/bell/';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/strings\/(\d+(?:[-_,]\d+)*)\/?$/);
    if (!match) return fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    const id = match[1].replace(/,/g, '_');
    const upstream = await fetch(UPSTREAM + id + '/', { cf: { cacheTtl: 60, cacheEverything: true } });
    if (!upstream.ok) {
      return new Response(`There is nothing for slides ${match[1]} yet.`, { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    }
    return new Response(request.method === 'HEAD' ? null : upstream.body, {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=60',
        'x-content-type-options': 'nosniff',
        'x-robots-tag': 'noindex',
      },
    });
  },
};
