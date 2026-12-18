// 군산 DSM — 늘 새 버전을 먼저 받고, 인터넷이 없을 때만 저장해 둔 첫 화면을 보여 줌
const CACHE = "dsm-shell-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || r.mode !== "navigate") return;
  e.respondWith(
    fetch(r, { cache: "no-store" }).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put("./", copy)); return res;
    }).catch(() => caches.match("./"))
  );
});
