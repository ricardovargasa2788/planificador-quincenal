// Permite abrir la app sin internet. Solo guarda estos archivos; nunca ve los montos.
'use strict';
const PREFIJO = 'planificador-', CACHE = PREFIJO + '1.1.0';
const ARCHIVOS = ['./', 'manifest.webmanifest', 'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/apple-180.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(l => Promise.all(l.filter(n => n.startsWith(PREFIJO) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));

// Primero internet, para tener siempre la última versión. Si no responde en 3 segundos, lo guardado.
self.addEventListener('fetch', e => {
  const abre = e.request.mode === 'navigate', llave = abre ? './' : e.request;
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), guardado = await c.match(llave);
    if (!guardado) return fetch(e.request);
    const red = fetch(e.request).then(async r => { if (r.ok && !r.redirected) await c.put(llave, r.clone()); return r.ok ? r : guardado; }).catch(() => guardado);
    e.waitUntil(red);
    return Promise.race([red, new Promise(ok => setTimeout(() => ok(guardado), 3000))]).then(r => r.clone());
  })());
});
