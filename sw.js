// Cosa manca: l'app si apre anche senza segnale (ultima copia); i dati si chiedono sempre prima alla rete.
const CACHE = 'cosamanca-v6';
const GUSCIO = ['./', 'index.html', 'manifest.webmanifest', 'icona-180.png', 'icona-192.png', 'icona-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(GUSCIO)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // rete prima, copia salvata se manca il segnale (vale per dati.json e per la pagina, cosi' si vede sempre l'ultima versione)
  e.respondWith(
    // cache: 'no-cache' = chiede sempre a GitHub se c'e' una versione nuova (GitHub direbbe al telefono di tenersi la copia 10 minuti)
    fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok && !url.pathname.endsWith('dati.json')) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
