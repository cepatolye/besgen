const C="besgen-v3";const F=["./","index.html","cizim.js","lab.js","fen-cizim.js","fen.js","fen-lab.js","turkce-lab.js","turkce.js","mat-1.js","mat-2.js","cekirdek.js","karalama.js","lexend.woff2","lexend-ext.woff2","manifest.webmanifest","icon-192.png","icon-512.png"];
addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));skipWaiting()});
// Aynı adreste başka uygulamalar da var: yalnız kendi eski sürümlerimizi sil
addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("besgen-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.open(C).then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?c.match("index.html"):Response.error())))))});
