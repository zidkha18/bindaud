// Service worker ringkas: simpan fail asas supaya app boleh dipasang & buka laju
const CACHE = "bindaud-v1-5";
const FAIL = ["./", "./index.html", "./glamping.jpg", "./logo-putih.png", "./icon-192.png", "./icon-512.png", "./manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FAIL))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))));
  self.clients.claim();
});
// Utamakan versi terkini dari internet; guna cache jika offline
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    const salin = r.clone(); caches.open(CACHE).then(c => c.put(e.request, salin)); return r;
  }).catch(() => caches.match(e.request)));
});
