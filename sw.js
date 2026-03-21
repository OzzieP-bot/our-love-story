// Service Worker for "Our Love Story" PWA
// ⚠️ IMPORTANT: Change the version number below after EVERY update!
// This tells Adriana's phone "hey, there's new content!"

const CACHE_NAME = 'adri-love-v3';  // ← CHANGE THIS (v2, v3, v4...) AFTER UPDATES!
const urlsToCache = [
  '/',
  '/index.html',
  '/love-letter.html',
  '/memories.html',
  '/styles.css',
  '/script.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

// Also cache gallery photos (they're numbered photo_001.jpg through photo_072.jpg)
for (let i = 1; i <= 72; i++) {
  urlsToCache.push(`/gallery/photo_${String(i).padStart(3, '0')}.jpg`);
}

// Install - cache all files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('💕 Caching love letter files...');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        // Force this service worker to become active immediately
        return self.skipWaiting();
      })
  );
});

// Activate - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('💕 Cleaning old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      // Take control of all pages immediately
      return self.clients.claim();
    })
  );
});

// Fetch - serve from cache, update from network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        if (response) {
          // Also fetch from network to update cache
          fetch(event.request).then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, networkResponse.clone());
              });
            }
          }).catch(() => {});
          return response;
        }
        return fetch(event.request);
      })
  );
});

// Listen for update messages
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
});
