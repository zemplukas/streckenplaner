// Offline: App immer, Karten nur dort, wo sie online schon angeschaut wurden.
const APP='sp-app-1',TILES='sp-tiles-1',MAX=3000;
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.add('./')).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
let n=0;
const tile=async(e,r)=>{const c=await caches.open(TILES),h=await c.match(r.url);if(h)return h;
 try{const x=await fetch(r.url,{mode:'cors',credentials:'omit'});if(x.ok){const k=x.clone();e.waitUntil(c.put(r.url,k).then(async()=>{if(++n%100===0){const a=await c.keys();await Promise.all(a.slice(0,Math.max(0,a.length-MAX)).map(q=>c.delete(q)))}}).catch(()=>{}))}return x}
 catch{return fetch(r)}};
const page=async r=>{const c=await caches.open(APP);try{const x=await fetch(r);if(x.ok)await c.put('./',x.clone());return x}catch{return await c.match('./')||Response.error()}};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(new URL(r.url).hostname==='wmts.geo.admin.ch')e.respondWith(tile(e,r));
 else if(r.mode==='navigate')e.respondWith(page(r))});
