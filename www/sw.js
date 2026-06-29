const CACHE_NAME = "lime-music-academy-v5";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/fonts/Pretendard-Regular.woff2",
  "./assets/fonts/Pretendard-SemiBold.woff2",
  "./assets/fonts/Pretendard-Bold.woff2",
  "./assets/fonts/Pretendard-ExtraBold.woff2",
  "./assets/icons/icon-48.webp",
  "./assets/icons/icon-72.webp",
  "./assets/icons/icon-96.webp",
  "./assets/icons/icon-128.webp",
  "./assets/icons/icon-192.webp",
  "./assets/icons/icon-256.webp",
  "./assets/icons/icon-512.webp",
  "./assets/etc/address.png",
  "./assets/etc/email.png",
  "./assets/etc/google.jpg",
  "./assets/etc/homepage.png",
  "./assets/etc/naver.jpg",
  "./assets/etc/phone.png",
  "./assets/performers/accompaniment-performer.png",
  "./assets/performers/kalimba-performer.png",
  "./assets/performers/ocarina-performer.png",
  "./assets/performers/recorder-performer.png",
  "./assets/performers/tonguedrum-performer.jpg",
  "./assets/performers/ukulele-performer.jpg",
  "./assets/sns/facebook.png",
  "./assets/sns/instagram.png",
  "./assets/sns/kakao.jpg",
  "./assets/sns/linkedin.png",
  "./assets/sns/threads.png",
  "./assets/sns/tiktok.png",
  "./assets/sns/x.png",
  "./assets/sns/youtube.png",
  "./assets/subjects/accompaniment.png",
  "./assets/subjects/kalimba.jpg",
  "./assets/subjects/ocarina.png",
  "./assets/subjects/recorder.png",
  "./assets/subjects/tonguedrum.png",
  "./assets/subjects/ukulele.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }).catch(() => caches.match("./index.html"))
  );
});
