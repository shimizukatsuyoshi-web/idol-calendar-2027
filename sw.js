const V="jis-cal-v4";
const FILES=["./","index.html","sync.html","manual-iphone.pdf","manual-android.pdf","data.js","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","img/m01.jpg","img/m02.jpg","img/m03.jpg","img/m04.jpg","img/m05.jpg","img/m06.jpg","img/m07.jpg","img/m08.jpg","img/m09.jpg","img/m10.jpg","img/m11.jpg","img/m12.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||e.request.url.endsWith(".ics"))return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==="opaque"){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}return res}).catch(()=>caches.match("index.html"))));
});
