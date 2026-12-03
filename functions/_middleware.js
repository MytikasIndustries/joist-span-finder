// Runs in front of every request to the site.
// 1. The old production address (mytikas-spans.pages.dev) forwards permanently
//    to https://mytikassteel.com, keeping the path and query, so shared links
//    still open the same project. Branch previews (name.mytikas-spans.pages.dev)
//    are left alone.
// 2. The span finder lives at /tools/joist-span-finder/. Links made when it was
//    the home page (/?mode=…, /?use=…, /?a=…) forward there, query intact.
// 3. Every address except the live site asks search engines not to index it.
export const OLD_HOST = 'mytikas-spans.pages.dev';
export const HOME = 'mytikassteel.com';
export const TOOL_PATH = '/tools/joist-span-finder/';
const TOOL_KEYS = ['mode', 'use', 'a'];

export function forwardUrl(requestUrl) {
  const url = new URL(requestUrl);
  if (url.hostname !== OLD_HOST) return null;
  url.protocol = 'https:';
  url.hostname = HOME;
  url.port = '';
  return url.toString();
}

export function toolUrl(requestUrl) {
  const url = new URL(requestUrl);
  if (url.pathname !== '/' && url.pathname !== '/index.html') return null;
  if (!TOOL_KEYS.some((k) => url.searchParams.has(k))) return null;
  url.pathname = TOOL_PATH;
  return url.toString();
}

export const onRequest = async ({ request, next }) => {
  const forwarded = forwardUrl(request.url);
  const to = forwarded ? (toolUrl(forwarded) ?? forwarded) : toolUrl(request.url);
  if (to) return Response.redirect(to, 301);
  const res = await next();
  if (new URL(request.url).hostname === HOME) return res;
  const out = new Response(res.body, res);
  out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return out;
};
