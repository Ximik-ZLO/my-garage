'use strict';
const CACHE='vp-static-20261205';
const FILES=['style.css','app.js','modules.js','extras.js','assets/brand.webp','assets/home-hero.webp','assets/home-end.webp','assets/garage.webp','assets/icon.png','icon-192.png','icon-512.png','manifest.webmanifest'];
const allowed=new Set(FILES.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('garage-')||k.startsWith('vp-static-'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!allowed.has(e.request.url))return;e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(e.request,r.clone())}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
