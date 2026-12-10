// Cache only the counter image. Page assets keep their normal network behavior.
const COUNTER_URL = 'https://hits.sh/huudiep207.github.io/portfolio.svg?label=%20&color=101c30&labelColor=101c30';
const CACHE = 'portfolio-counter-30min-v1';
const STAMP = new URL('/counter-cache-timestamp', self.location.origin).href;
const WINDOW_MS = 30 * 60 * 1000;
let pending;
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
async function getCounter() {
 const cache = await caches.open(CACHE);
 const [saved, stamp] = await Promise.all([cache.match(COUNTER_URL), cache.match(STAMP)]);
 const time = stamp ? Number(await stamp.text()) : 0;
 const age = Date.now() - time;
 if (saved && age >= 0 && age < WINDOW_MS) return saved;
 try {
  const response = await fetch(COUNTER_URL, {mode:'no-cors', credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store'});
  if (response.type !== 'opaque' && !response.ok) throw Error('Counter unavailable');
  await cache.put(COUNTER_URL, response.clone());
  await cache.put(STAMP, new Response(String(Date.now())));
  return response;
 } catch (error) {
  if (saved) return saved;
  throw error;
 }
}
self.addEventListener('fetch', event => {
 if (event.request.url !== COUNTER_URL) return;
 // Share one increment even if several tabs open together.
 if (!pending) pending = getCounter().finally(() => { pending = undefined; });
 event.respondWith(pending.then(response => response.clone()));
});
