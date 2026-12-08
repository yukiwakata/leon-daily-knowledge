const scope = new URL(self.registration.scope);
const prefix = "leon-reader-lite:" + scope.pathname + ":";
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(key => key.startsWith(prefix)).map(key => caches.delete(key)));
  await self.clients.claim();
  await self.registration.unregister();
})()));
