// Page: newest copy when online, saved copy offline. Fonts and icon: saved copy first.
const C='irontrack-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-dark.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(platework|voltwell|irontrack)-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const save=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,y)))}return x};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(save).catch(()=>caches.match('./')));
  else if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$/.test(u.host))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)));
});
