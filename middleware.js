// houseofsuntory.whiskyadvocate.com serves the DOJO feature (the /dojo folder) at its root.
// A vercel.json rewrite can't do this because the root index.html is matched first.
const DOJO_HOST = /^(houseofsuntory\.whiskyadvocate\.com|suntory26-.*\.vercel\.app)$/;

export const config = { matcher: '/' };

export default function middleware(request) {
  const host = (request.headers.get('host') || '').toLowerCase();
  if (!DOJO_HOST.test(host)) return;
  return new Response(null, {
    headers: { 'x-middleware-rewrite': new URL('/dojo', request.url).toString() },
  });
}
