/* Offline support. Pages and files come from the network when it is there, so
   updates show up straight away, and from this cache when it is not. */
const CACHE = "ashta-v3";
const FILES = ["./", "index.html", "manifest.webmanifest", "vendor/peerjs.min.js",
               "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("ashta-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== "GET") return;
  const font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !font) return;
  const key = font ? request : url.origin + url.pathname;     // ignore ?room=...

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (font){
      const saved = await cache.match(key);
      if (saved) return saved;
    }
    try {
      const fresh = await fetch(request);
      if (fresh.ok || fresh.type === "opaque") cache.put(key, fresh.clone());
      return fresh;
    } catch (error) {
      const saved = await cache.match(key) || (request.mode === "navigate" && await cache.match("index.html"));
      if (saved) return saved;
      throw error;
    }
  })());
});
