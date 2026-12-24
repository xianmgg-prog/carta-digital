// Deja la carta disponible sin conexión. Con conexión, siempre se pide la versión más reciente.
const CACHE = 'carta-sete-socalcos-v2';
const ARCHIVOS = ['./', 'index.html', 'estilo.css', 'datos.js', 'platos.js', 'app.js', 'app.webmanifest', 'icono.svg', 'icono-192.png', 'icono-512.png', 'fuentes/faculty-glyphic.woff2', 'fuentes/instrument-sans.woff2'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('carta-sete-socalcos') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copia))); }
      return r;
    }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error())
  );
});
