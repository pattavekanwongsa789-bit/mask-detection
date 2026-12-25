// Service Worker: ทำให้แอปติดตั้งลงหน้าจอโฮมของมือถือได้ (PWA)
const CACHE_NAME = "mask-detection-v1";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

// เก็บไฟล์หลักของแอปไว้ในเครื่องตอนติดตั้ง
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES)));
});

// ดึงไฟล์จากอินเทอร์เน็ตก่อน ถ้าไม่มีเน็ตค่อยใช้ไฟล์ที่เก็บไว้
self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
