// CUECHART 서비스 워커(자동 생성 — 직접 고치지 않는다). 빌드 18115bcb736f · 버전 1.0.0-beta.9
// 정책: 새 버전은 내려받아 대기만 한다(skipWaiting 은 앱이 경기 밖에서 요청할 때만). 앱 껍데기는 캐시 우선이라 오프라인에서 열린다.
const CACHE = 'cuechart-18115bcb736f';
const BASE = "/cuechart/";
const PRECACHE = ["/cuechart/","/cuechart/_expo/static/js/web/%5Bid%5D-22c498f0f9a9faeca9e0780e2d429ca3.js","/cuechart/_expo/static/js/web/%5Bid%5D-236540a6c8df1bd132a31a2e1bc48d4d.js","/cuechart/_expo/static/js/web/%5Bid%5D-40125430bcfe860f69cb386237a979b0.js","/cuechart/_expo/static/js/web/%5Bid%5D-932eca3e8a1c606b6519d7162363d55b.js","/cuechart/_expo/static/js/web/__common-ba2080c1ccaba2331ee0d24bbf8d38fe.js","/cuechart/_expo/static/js/web/__expo-metro-runtime-a211b47187055e837b51d412a760fd93.js","/cuechart/_expo/static/js/web/_layout-330745529283e1a2f93bdd0758311dc8.js","/cuechart/_expo/static/js/web/board-1c5016f6e7f0fb6b4103732386811c25.js","/cuechart/_expo/static/js/web/index-709c26edfee9ec02f992f7d7b0d0eef7.js","/cuechart/_expo/static/js/web/index-e2fa8382545113b896a7a8e72be82077.js","/cuechart/_expo/static/js/web/players-f3983346e47c6c6cce85a5e1b068edc3.js","/cuechart/_expo/static/js/web/settings-0ec2654dedbd524eb59451ab088e3711.js","/cuechart/_expo/static/js/web/setup-07faf2c25509694290ae706a947bfc14.js","/cuechart/_expo/static/js/web/stats-890335f280aae07e6a1beb9edcea91d5.js","/cuechart/assets/assets/sfx/shotclock-beep.cf99c93c58c1737a7deb0a988275d590.wav","/cuechart/assets/assets/sfx/switch-2tone.cd758ed0f8054e7a3519e8c7c1df5c20.wav","/cuechart/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/cuechart/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/cuechart/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/cuechart/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/cuechart/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55%402x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55%403x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55%404x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7%402x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7%403x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7%404x.png","/cuechart/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/cuechart/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/cuechart/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/cuechart/favicon.ico","/cuechart/icons/apple-touch-icon.png","/cuechart/icons/icon-192.png","/cuechart/icons/icon-512.png","/cuechart/icons/icon-maskable-512.png","/cuechart/index.html","/cuechart/manifest.webmanifest"];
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
