import { test } from 'node:test';
import assert from 'node:assert/strict';
import { forwardUrl, onRequest } from '../functions/_middleware.js';

test('the old address forwards to mytikassteel.com with path and query', () => {
  assert.equal(forwardUrl('https://mytikas-spans.pages.dev/'), 'https://mytikassteel.com/');
  assert.equal(forwardUrl('http://mytikas-spans.pages.dev/?mode=project&a=deck~20~14'), 'https://mytikassteel.com/?mode=project&a=deck~20~14');
});

test('the new home and branch previews are not forwarded', async () => {
  assert.equal(forwardUrl('https://mytikassteel.com/?x=1'), null);
  assert.equal(forwardUrl('https://project-mode.mytikas-spans.pages.dev/'), null);
  const res = await onRequest({ request: new Request('https://mytikas-spans.pages.dev/a?b=1'), next: () => new Response('page') });
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('Location'), 'https://mytikassteel.com/a?b=1');
  const pass = await onRequest({ request: new Request('https://mytikassteel.com/'), next: () => new Response('page') });
  assert.equal(await pass.text(), 'page');
});
