const CORE_CACHE = 'my-ent-core-v3';
const IMAGE_CACHE = 'my-ent-images-v1';

const CORE_ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
  '/disease/ear_data.js',
  '/disease/nose_data.js',
  '/disease/throat_data.js',
  '/disease/neck_data.js',
  '/disease/operations.js',
  '/disease/glossary.js',
  '/disease/mcq_data.js',
  '/disease/ospe_data.js',
  '/ear.jpg',
  '/nose.jpg',
  '/throat.jpg',
  '/neck.jpg',
  '/mcq.jpg',
  '/ospe.jpg',
  '/logo.jpg',
  '/logo1.jpg',
  '/logo2.jpg',
  '/logo3.jpg',
  '/fevicon.jpg',
  '/favicon.png',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png'
];

const IMAGE_ASSETS = [
  '/images/Ch1.jpg',
  '/images/Ch2.jpg',
  '/images/Ch3.jpg',
  '/images/Otm.jpg',
  '/images/Otm1.jpg',
  '/images/Tg1.jpg',
  '/images/Tg2.jpg',
  '/images/Tg3.jpg',
  '/images/Tg4.jpg',
  '/images/abs.jpg',
  '/images/ach.jpg',
  '/images/ach1.jpg',
  '/images/ach2.jpg',
  '/images/ach3.jpg',
  '/images/aden.jpg',
  '/images/ang.jpg',
  '/images/antro.jpg',
  '/images/antro2.jpg',
  '/images/antro3.jpg',
  '/images/aom.jpg',
  '/images/asc.jpg',
  '/images/atr.jpg',
  '/images/atr1.jpg',
  '/images/atr2.jpg',
  '/images/baro.jpg',
  '/images/branch3.jpg',
  '/images/branchial_1.jpg',
  '/images/branchial_2.jpg',
  '/images/branchial_4.jpg',
  '/images/ca_eso.jpg',
  '/images/ca_eso1.jpg',
  '/images/ca_eso2.jpg',
  '/images/car.jpg',
  '/images/chev.jpg',
  '/images/chole.jpeg',
  '/images/csom.jpeg',
  '/images/dep.jpg',
  '/images/dns.jpg',
  '/images/epi1.jpg',
  '/images/epi2.jpg',
  '/images/epi3.jpg',
  '/images/epi4.jpg',
  '/images/epi5.jpg',
  '/images/epi6.jpg',
  '/images/eso1.jpg',
  '/images/eso2.jpg',
  '/images/eso3.jpg',
  '/images/eso4.jpg',
  '/images/eso5.jpg',
  '/images/eso6.jpg',
  '/images/eth.jpg',
  '/images/eth2.jpg',
  '/images/fra.jpg',
  '/images/glu.jpg',
  '/images/goit.jpg',
  '/images/gro.jpg',
  '/images/hem.jpg',
  '/images/il.jpg',
  '/images/jar.jpg',
  '/images/meni.jpg',
  '/images/meni1.jpg',
  '/images/ms.jpg',
  '/images/ms1.jpg',
  '/images/myrin.jpg',
  '/images/nose.jpg',
  '/images/ospe_10.jpg',
  '/images/ospe_11.jpg',
  '/images/ospe_12.jpg',
  '/images/ospe_2.jpg',
  '/images/ospe_23.jpg',
  '/images/ospe_24.jpg',
  '/images/ospe_25.jpg',
  '/images/ospe_26.jpg',
  '/images/ospe_27.jpg',
  '/images/ospe_28.jpg',
  '/images/ospe_29.jpg',
  '/images/ospe_3.jpg',
  '/images/ospe_30.jpg',
  '/images/ospe_31.jpg',
  '/images/ospe_32.jpg',
  '/images/ospe_33.jpg',
  '/images/ospe_4.jpg',
  '/images/ospe_5.jpg',
  '/images/ospe_6.jpg',
  '/images/ospe_7.jpg',
  '/images/ospe_8.jpg',
  '/images/ospe_9.jpg',
  '/images/otos.jpg',
  '/images/pa.jpg',
  '/images/pa1.jpg',
  '/images/pa2.jpg',
  '/images/paa.jpg',
  '/images/pac.jpg',
  '/images/pae.jpg',
  '/images/pae1.jpg',
  '/images/pao.jpg',
  '/images/pas.jpg',
  '/images/pas1.jpg',
  '/images/pem.jpg',
  '/images/per.jpg',
  '/images/pla.jpg',
  '/images/pla1.jpg',
  '/images/pns.jpg',
  '/images/polyp.jpg',
  '/images/prc1.jpg',
  '/images/quin.jpg',
  '/images/ran.jpg',
  '/images/ret1.jpg',
  '/images/ret2.jpg',
  '/images/rinos.jpg',
  '/images/rsg.jpg',
  '/images/septo.jpg',
  '/images/sg1.jpg',
  '/images/sg2.jpg',
  '/images/sg3.jpg',
  '/images/sg4.jpg',
  '/images/sg5.jpg',
  '/images/sg6.jpg',
  '/images/sg7.jpg',
  '/images/sin1.jpg',
  '/images/sin2.jpg',
  '/images/sin3.jpg',
  '/images/sin4.jpg',
  '/images/sin5.jpg',
  '/images/spor.jpg',
  '/images/spor1.jpg',
  '/images/spor2.jpg',
  '/images/spori.jpg',
  '/images/ss.jpg',
  '/images/ss1.jpg',
  '/images/ss2.jpg',
  '/images/ss3.jpg',
  '/images/ss4.jpg',
  '/images/ss5.jpg',
  '/images/ss6.jpg',
  '/images/step.jpg',
  '/images/steps.jpeg',
  '/images/swartz.jpg',
  '/images/syn.jpg',
  '/images/ta.jpg',
  '/images/ta1.jpg',
  '/images/ta2.jpg',
  '/images/ta3.jpg',
  '/images/ta4.jpg',
  '/images/tc1.jpg',
  '/images/tc2.jpg',
  '/images/tf.jpg',
  '/images/tgc.jpg',
  '/images/tileys.jpg',
  '/images/ton1.jpg',
  '/images/ton2.jpg',
  '/images/ton3.jpg',
  '/images/ton4.jpg',
  '/images/ton5.jpg',
  '/images/tymp.jpg',
  '/images/vcp.jpg',
  '/images/wals.jpg'
];

async function precacheResilient(cacheName, urls, batchSize) {
  const cache = await caches.open(cacheName);
  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    await Promise.allSettled(
      batch.map(async (url) => {
        try {
          const existing = await cache.match(url);
          if (existing) return;
          const res = await fetch(url);
          if (res.ok) {
            await cache.put(url, res);
          }
        } catch (err) {
          // Skip individual asset failures so offline shell install always succeeds.
        }
      })
    );
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const coreCache = await caches.open(CORE_CACHE);
      await coreCache.addAll(CORE_ASSETS);
      await precacheResilient(IMAGE_CACHE, IMAGE_ASSETS, 6);
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('my-ent-') && key !== CORE_CACHE && key !== IMAGE_CACHE)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Bypass cache completely for explicit cache-busted update checks
  if (req.cache === 'no-store' || url.searchParams.has('t')) {
    event.respondWith(fetch(req));
    return;
  }

  // Network-First for HTML navigations (offline fallback to cached index.html)
  if (req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html')) {
    event.respondWith(
      (async () => {
        try {
          const networkRes = await fetch(req);
          if (networkRes.ok) {
            const cache = await caches.open(CORE_CACHE);
            cache.put('/index.html', networkRes.clone());
          }
          return networkRes;
        } catch (err) {
          const cache = await caches.open(CORE_CACHE);
          return (await cache.match('/index.html')) || (await cache.match('/'));
        }
      })()
    );
    return;
  }

  // Cache-First for images (disease photos, OSPE images, icons, logos)
  if (req.destination === 'image' || url.pathname.startsWith('/images/')) {
    event.respondWith(
      (async () => {
        const cached = (await caches.match(req)) || (await caches.match(url.pathname));
        if (cached) return cached;
        try {
          const networkRes = await fetch(req);
          if (networkRes.ok) {
            const cache = await caches.open(IMAGE_CACHE);
            cache.put(req, networkRes.clone());
          }
          return networkRes;
        } catch (err) {
          return Response.error();
        }
      })()
    );
    return;
  }

  // Network-First for disease data, scripts, styles, and manifest (offline fallback to cache)
  event.respondWith(
    (async () => {
      const cache = await caches.open(CORE_CACHE);
      try {
        const networkRes = await fetch(req);
        if (networkRes.ok) {
          cache.put(req, networkRes.clone());
        }
        return networkRes;
      } catch (err) {
        return (await cache.match(req)) || (await cache.match(url.pathname)) || Response.error();
      }
    })()
  );
});
