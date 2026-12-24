// 离线支持：模型文件优先用缓存，页面优先用网络。改了 pose/ 里的文件时把版本号加一。
const C = 'fit-track-1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'num.woff2', 'pose/pose.js', 'manifest.webmanifest', 'icon-192.png'])).then(() => skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('fit-track-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(C).then(async c => {
    const save = r => { if (r.status === 200) e.waitUntil(c.put(e.request, r.clone())); return r; };
    if (u.pathname.includes('/pose/')) return await c.match(e.request) || save(await fetch(e.request));
    try { return save(await fetch(e.request)); } catch (x) { const r = await c.match(e.request); if (r) return r; throw x; }
  }));
});
