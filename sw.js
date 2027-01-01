// Lets Parking Defender open, and make its PDF, with no signal.
// The newest version is used whenever the network answers within 4 seconds.
// Raise this number whenever parking.json changes, so saved copies get replaced.
const CACHE = 'parking-defender-v2';
const PDF = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
const FILES = ['./', 'parking.json', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  await c.add(PDF).catch(() => {}); // fetched again on first use if this fails
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('parking-defender-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && u.href !== PDF)) return;
  u.search = ''; // links shared on Facebook get extra text added to the address
  const key = u.href;
  const net = (async () => {
    const r = await fetch(e.request);
    if (r.ok) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  })();
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key);
    if (!saved) return net;
    if (key === PDF) return saved;
    const slow = new Promise(r => setTimeout(r, 4000, saved.clone()));
    return Promise.race([net.catch(() => saved), slow]);
  })());
});
