const CACHE_NAME = "small-business-manager-v1";

const APP_FILES = [
    "./",
    "./index.html",
    "./manifest.json",
    "./app-icon.svg"
];

// INSTALL AND CACHE THE APP FILES
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(APP_FILES);
        })
    );

    self.skipWaiting();
});

// REMOVE OLD CACHES
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );

    self.clients.claim();
});

// LOAD PAGES WITH OFFLINE SUPPORT
self.addEventListener("fetch", event => {
    if (event.request.mode === "navigate") {
        event.respondWith(
            fetch(event.request).catch(() => {
                return caches.match("./index.html");
            })
        );
    }
});
