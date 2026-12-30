/* Uso senza rete: prima provo la rete (così vedi sempre l'ultima versione),
   se non risponde uso la copia salvata. */
const CACHE = "apm-studio-1";
const FILES = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-180.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("apm-studio-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  const page = r.mode === "navigate";
  const key = page ? "./" : r;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(page ? new Request(u.pathname, { cache: "no-cache" }) : r).then(res => {
      if (res.ok) cache.put(key, res.clone());
      return res;
    });
    const saved = await cache.match(key);
    if (!saved) return net;
    const slow = new Promise(ok => setTimeout(() => ok(null), 5000));   /* rete lenta: dopo 5 secondi mostro la copia */
    const res = await Promise.race([net.catch(() => null), slow]);
    e.waitUntil(net.catch(() => null));
    return res && res.ok ? res : saved;
  })());
});
