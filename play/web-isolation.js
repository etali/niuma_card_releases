// GitHub Pages serves static files without COOP/COEP headers. Scope isolation
// to this game. Keep normal HTTP caching, redirects and offline behavior.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
    const request = event.request;
    if (new URL(request.url).origin !== self.location.origin ||
        (request.mode !== "navigate" && request.destination !== "worker")) return;
    event.respondWith((async () => {
        const response = await fetch(request);
        if (!response.ok || response.redirected) return response;
        const headers = new Headers(response.headers);
        headers.set("Cross-Origin-Opener-Policy", "same-origin");
        headers.set("Cross-Origin-Embedder-Policy", "require-corp");
        return new Response(response.body, {status: response.status, statusText: response.statusText, headers});
    })());
});
