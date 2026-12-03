// The tool's home is https://mytikassteel.com. Requests to the old production
// address (mytikas-spans.pages.dev) forward there permanently, keeping the path
// and query so shared links still open the same project. Branch previews
// (name.mytikas-spans.pages.dev) are left alone.
export const OLD_HOST = 'mytikas-spans.pages.dev';
export const HOME = 'mytikassteel.com';

export function forwardUrl(requestUrl) {
  const url = new URL(requestUrl);
  if (url.hostname !== OLD_HOST) return null;
  url.protocol = 'https:';
  url.hostname = HOME;
  url.port = '';
  return url.toString();
}

export const onRequest = async ({ request, next }) => {
  const to = forwardUrl(request.url);
  return to ? Response.redirect(to, 301) : next();
};
