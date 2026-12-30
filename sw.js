// Guarda la página para abrirla sin internet. Con internet manda siempre la versión nueva.
// El origen hugh0ah.github.io es compartido: solo se tocan cachés con este prefijo.
const PREFIJO = 'para-sonia-';
const CACHE = PREFIJO + '676875c34d53';
const BASE = new URL('./', self.location).href;
const RECURSOS = ["recursos/chunk-2PCJCYHQ.js","recursos/chunk-KPJBSUJM.js","recursos/luces-4DSKGRXJ.js","recursos/pdf-visor-CL73QD2H.js","recursos/virtual_img-worker-5CPOAG4O.js"];
const ARCHIVOS = [...RECURSOS, './', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-maskable.png', 'icono-180.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: RECURSOS.includes(a) ? 'force-cache' : 'no-cache' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIJO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  url.search = url.hash = '';
  const clave = url.href === BASE + 'index.html' ? BASE : url.href;
  // Los modelos de IA no pasan por aquí: los guarda la propia página.
  if (e.request.method !== 'GET' || !ARCHIVOS.some((a) => new URL(a, BASE).href === clave)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const guardado = await cache.match(clave);
    // Los módulos llevan una huella en el nombre. No volver a bajarlos al usarlos.
    if (guardado && clave.startsWith(BASE + 'recursos/')) return guardado;
    const red = fetch(clave, { cache: 'no-cache' }).then(async (r) => {
      if (r.ok) await cache.put(clave, r.clone()).catch(() => {});
      return r;
    });
    if (!guardado) return red;
    e.waitUntil(red.catch(() => {}));
    // Con red lenta o caída, la copia guardada.
    const espera = new Promise((ok) => setTimeout(ok, 4000, guardado));
    return Promise.race([red.then((r) => (r.ok ? r : guardado)), espera]).catch(() => guardado);
  })());
});
