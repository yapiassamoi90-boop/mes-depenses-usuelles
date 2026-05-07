// sw.js - Gardien de la mémoire pour l'application H@B

// 1. On change le nom ici pour forcer la mise à jour sur ton téléphone
const CACHE_NAME = 'hab-expenses-v2'; 

const FILES_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  'https://cdn.tailwindcss.com',
  'https://cdn.jsdelivr.net/npm/chart.js'
];

// Installation : Le téléphone télécharge les nouveaux fichiers
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

// Activation : On supprime l'ancienne version (v1) pour faire de la place
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          // Si on trouve un vieux cache qui n'est pas v2, on l'efface
          return caches.delete(key);
        }
      }));
    })
  );
});

// Récupération : On utilise le cache pour que l'app s'ouvre instantanément
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});