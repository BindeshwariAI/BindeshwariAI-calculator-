
const CACHE_NAME = "bindeshwari-ai-v1";

const FILES_TO_CACHE = [
  "/BindeshwariAI-calculator-/",
  "/BindeshwariAI-calculator-/index.html",
  "/BindeshwariAI-calculator-/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(FILES_TO_CACHE)
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request)
    )
  );
});
