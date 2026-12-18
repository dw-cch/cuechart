// CUECHART 서비스 워커(자동 생성 — 직접 고치지 않는다). 빌드 117300116e9e · 버전 1.0.0-beta.4
// 정책: 새 버전은 내려받아 대기만 한다(skipWaiting 은 앱이 경기 밖에서 요청할 때만). 앱 껍데기는 캐시 우선이라 오프라인에서 열린다.
const CACHE = 'cuechart-117300116e9e';
const BASE = "/cuechart/";
const PRECACHE = ["/cuechart/","/cuechart/_expo/static/js/web/%5Bid%5D-2bb14b8bd9ac62c068760bc038251945.js","/cuechart/_expo/static/js/web/%5Bid%5D-5ccbe8c41dcbaf1c860a23fb520457b7.js","/cuechart/_expo/static/js/web/%5Bid%5D-6b1ec3fe84acd05b2a7ce09052642ced.js","/cuechart/_expo/static/js/web/__common-8b2901c29a31c1a67d550a6099e58d97.js","/cuechart/_expo/static/js/web/__expo-metro-runtime-a211b47187055e837b51d412a760fd93.js","/cuechart/_expo/static/js/web/_layout-c0b00b86c5018cd0dd5b0d5fd6497c4d.js","/cuechart/_expo/static/js/web/board-3ea31b73acf065b5931a64910baadaaf.js","/cuechart/_expo/static/js/web/index-d1bc698cfe31120130bdb990274819ba.js","/cuechart/_expo/static/js/web/index-dd2ce719c30246f991dbd36b38937044.js","/cuechart/_expo/static/js/web/players-969992062d3cc502bd4d48cc4bdbedb8.js","/cuechart/_expo/static/js/web/settings-d3f0fd8355461f119cab0365a41b7c25.js","/cuechart/_expo/static/js/web/setup-ff8360d60cd9418a5970b9864b664e7f.js","/cuechart/_expo/static/js/web/stats-603df5c0688c5e30d87eaa752b381f98.js","/cuechart/assets/assets/sfx/shotclock-beep.cf99c93c58c1737a7deb0a988275d590.wav","/cuechart/assets/assets/sfx/switch-2tone.cd758ed0f8054e7a3519e8c7c1df5c20.wav","/cuechart/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/cuechart/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/cuechart/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/cuechart/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/cuechart/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55%402x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55%403x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55%404x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7%402x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7%403x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7%404x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/cuechart/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/cuechart/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/cuechart/favicon.ico","/cuechart/icons/apple-touch-icon.png","/cuechart/icons/icon-192.png","/cuechart/icons/icon-512.png","/cuechart/icons/icon-maskable-512.png","/cuechart/index.html","/cuechart/manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('cuechart-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return; // 다른 주소(업데이트 목록 등)는 건드리지 않음
  if (req.mode === 'navigate') {
    e.respondWith(caches.match(BASE, { ignoreSearch: true }).then((r) => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
