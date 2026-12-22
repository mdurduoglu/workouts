// Saves every file of the app on the phone. vite.config.js fills in the two values.
const VERSION = '4871d12c0f3d'
const FILES = ["./","./assets/index-gh20s0rT.js","./assets/index-GN6WNyZE.css","./assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","./assets/inter-latin-wght-normal-B-_oQOMI.woff2","./assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","./assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./manifest.webmanifest"]
const PREFIX = 'workout-app-'

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PREFIX + VERSION)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => name.startsWith(PREFIX) && name !== PREFIX + VERSION).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  // The repair button uses this to check that the internet works.
  if (request.url.includes('?check=')) return
  const wanted = request.mode === 'navigate' ? './' : request
  event.respondWith(
    caches.open(PREFIX + VERSION).then((cache) => cache.match(wanted)).catch(() => undefined).then((saved) => saved ?? fetch(request)),
  )
})
