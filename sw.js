/* =========================================================
   Creator Studio — Service Worker
   Offline-first cache for the PWA shell and local assets.
   ========================================================= */

const CACHE_VERSION = "creator-studio-v2.0.10";
const CACHE_PREFIX = "creator-studio-";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/app.js",
  "./manifest.json",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./fonts/ibm-plex-sans-arabic-arabic-400.woff2",
  "./fonts/ibm-plex-sans-arabic-arabic-500.woff2",
  "./fonts/ibm-plex-sans-arabic-arabic-600.woff2",
  "./fonts/ibm-plex-sans-arabic-arabic-700.woff2",
  "./fonts/ibm-plex-sans-arabic-latin-400.woff2",
  "./fonts/ibm-plex-sans-arabic-latin-500.woff2",
  "./fonts/ibm-plex-sans-arabic-latin-600.woff2",
  "./fonts/ibm-plex-sans-arabic-latin-700.woff2",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_VERSION);
      // addAll fails the whole install if a single asset is missing, so add
      // each URL individually and keep going.
      await Promise.all(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => null)
        )
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      );
      if (self.registration.navigationPreload) {
        try {
          await self.registration.navigationPreload.disable();
        } catch (_) {
          /* ignore */
        }
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

async function networkFirstNavigation(request) {
  const cache = await caches.open(CACHE_VERSION);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      cache.put("./index.html", response.clone());
      return response;
    }
    throw new Error("bad response");
  } catch (_) {
    const cached = (await cache.match(request)) || (await cache.match("./index.html")) || (await cache.match("./"));
    if (cached) return cached;
    return new Response(
      "<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\"><title>دون اتصال</title><body style=\"font-family:system-ui;padding:2rem;text-align:center\"><h1>أنت دون اتصال</h1><p>افتح التطبيق مرة واحدة على الأقل وأنت متصل لتخزين الواجهة.</p></body></html>",
      { headers: { "Content-Type": "text/html; charset=utf-8" }, status: 200 }
    );
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_VERSION);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => null);
  return cached || (await network) || Response.error();
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  const destination = request.destination;
  const isStatic =
    destination === "style" ||
    destination === "script" ||
    destination === "font" ||
    destination === "image" ||
    destination === "manifest" ||
    url.pathname.endsWith(".json") ||
    url.pathname.endsWith(".webmanifest");

  if (isStatic) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
