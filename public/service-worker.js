const CACHE_NAME = 'drishti-vani-cache-v1'
const OFFLINE_URL = '/offline.html'

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192x192.png',
  '/icon-512x512.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll([...STATIC_ASSETS, OFFLINE_URL])).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  )
})

function isApiRequest(request) {
  const url = new URL(request.url)
  return url.pathname.startsWith('/api')
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  if (isApiRequest(request)) {
    // Network-first for API calls
    event.respondWith(
      fetch(request)
        .then((res) => {
          const resClone = res.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(request, resClone))
          return res
        })
        .catch(() => caches.match(request).then((res) => res || caches.match(OFFLINE_URL)))
    )
    return
  }

  // Cache-first for static assets
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((res) => {
      const resClone = res.clone()
      caches.open(CACHE_NAME).then((cache) => cache.put(request, resClone))
      return res
    }).catch(() => caches.match(OFFLINE_URL)))
  )
})

// Install prompt messaging (optional hook)
self.addEventListener('message', (event) => {
  // reserved for future messaging
})


