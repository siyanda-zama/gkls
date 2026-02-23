// GKLS - Global Kingdom Leadership Summit - Service Worker
// Version 1.0.0

const CACHE_NAME = 'gkls-v1';
const OFFLINE_URL = '/offline';

// Assets to cache immediately on install
const PRECACHE_ASSETS = [
  '/',
  '/offline',
  '/manifest.json',
  '/gkls-logo.png',
];

// Install event - cache essential assets
self.addEventListener('install', (event) => {
  console.log('[ServiceWorker] Install');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[ServiceWorker] Pre-caching offline page and assets');
      return cache.addAll(PRECACHE_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[ServiceWorker] Activate');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[ServiceWorker] Removing old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - network-first strategy for API calls, cache-first for assets
self.addEventListener('fetch', (event) => {
  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  // Skip chrome-extension and other non-http(s) requests
  if (!event.request.url.startsWith('http')) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        // Network-first strategy for API calls and HTML pages
        if (
          event.request.url.includes('/api/') ||
          event.request.mode === 'navigate'
        ) {
          const networkResponse = await fetch(event.request);

          // Cache successful responses
          if (networkResponse.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(event.request, networkResponse.clone());
          }

          return networkResponse;
        }

        // Cache-first strategy for static assets
        const cachedResponse = await caches.match(event.request);
        if (cachedResponse) {
          return cachedResponse;
        }

        const networkResponse = await fetch(event.request);

        // Cache successful responses for static assets
        if (networkResponse.status === 200 && event.request.method === 'GET') {
          const cache = await caches.open(CACHE_NAME);
          cache.put(event.request, networkResponse.clone());
        }

        return networkResponse;
      } catch (error) {
        console.log('[ServiceWorker] Fetch failed, returning offline page:', error);

        // Return offline page for navigation requests
        if (event.request.mode === 'navigate') {
          const cache = await caches.open(CACHE_NAME);
          const cachedResponse = await cache.match(OFFLINE_URL);
          if (cachedResponse) {
            return cachedResponse;
          }
        }

        // Try to return cached version
        const cachedResponse = await caches.match(event.request);
        if (cachedResponse) {
          return cachedResponse;
        }

        throw error;
      }
    })()
  );
});

// Background sync for offline data
self.addEventListener('sync', (event) => {
  console.log('[ServiceWorker] Background sync:', event.tag);

  if (event.tag === 'sync-analytics') {
    event.waitUntil(syncAnalytics());
  } else if (event.tag === 'sync-networking') {
    event.waitUntil(syncNetworking());
  }
});

// Push notification support
self.addEventListener('push', (event) => {
  console.log('[ServiceWorker] Push received');

  const options = {
    body: event.data ? event.data.text() : 'New update available',
    icon: '/gkls-logo.png',
    badge: '/gkls-logo.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'View',
        icon: '/gkls-logo.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/gkls-logo.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('GKLS', options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  console.log('[ServiceWorker] Notification click:', event.action);

  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Helper functions for background sync
async function syncAnalytics() {
  try {
    // Get pending analytics data from IndexedDB
    const db = await openDB();
    const pendingAnalytics = await db.getAll('analytics');

    if (pendingAnalytics.length > 0) {
      // Send to backend
      await fetch('/api/analytics/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pendingAnalytics)
      });

      // Clear synced data
      await db.clear('analytics');
      console.log('[ServiceWorker] Analytics synced successfully');
    }
  } catch (error) {
    console.error('[ServiceWorker] Analytics sync failed:', error);
    throw error;
  }
}

async function syncNetworking() {
  try {
    // Get pending networking connections from IndexedDB
    const db = await openDB();
    const pendingConnections = await db.getAll('networking');

    if (pendingConnections.length > 0) {
      // Send to backend
      await fetch('/api/networking/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pendingConnections)
      });

      // Clear synced data
      await db.clear('networking');
      console.log('[ServiceWorker] Networking data synced successfully');
    }
  } catch (error) {
    console.error('[ServiceWorker] Networking sync failed:', error);
    throw error;
  }
}

// IndexedDB helper
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('gkls-offline-db', 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains('analytics')) {
        db.createObjectStore('analytics', { keyPath: 'id', autoIncrement: true });
      }

      if (!db.objectStoreNames.contains('networking')) {
        db.createObjectStore('networking', { keyPath: 'id', autoIncrement: true });
      }
    };
  });
}
