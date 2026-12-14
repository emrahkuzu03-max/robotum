// Çevrimdışı çalışma: uygulama dosyalarını saklar, internet varsa arka planda günceller.
// Dosyalar değişince SURUM'u artırın.
const SURUM = 'robotum-v6';
const DOSYALAR = [
  './', 'index.html', 'manifest.json', 'ikon.svg', 'css/stil.css',
  'ikonlar/ikon-192.png', 'ikonlar/ikon-512.png', 'ikonlar/ikon-maskable-512.png',
  'js/uygulama.js', 'js/ortak.js', 'js/ev3.js', 'js/sim.js', 'js/dersler.js',
  'js/olcer.js', 'js/kumanda.js', 'js/program.js', 'js/resimler.js', 'js/derleyici.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(adlar => Promise.all(adlar.filter(a => a !== SURUM).map(a => caches.delete(a))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const istek = e.request;
  if (istek.method !== 'GET') return;
  e.respondWith(caches.open(SURUM).then(async c => {
    const kayitli = await c.match(istek, { ignoreSearch: true });
    const ag = fetch(istek).then(cevap => {
      if (cevap.ok && new URL(istek.url).origin === location.origin) c.put(istek, cevap.clone());
      return cevap;
    }).catch(() => kayitli);
    return kayitli || ag;
  }));
});
