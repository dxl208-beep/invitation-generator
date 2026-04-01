const CACHE_NAME = 'invitation-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/invitation_base.webp',
  '/count.js',
  '/favicon.ico'
];

// 安装时缓存资源
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// 拦截请求，优先缓存
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});
