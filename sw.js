// يحفظ اللعبة على الجهاز لتعمل بلا إنترنت، ويأخذ الجديد كلما توفّر الاتصال.
const V="kids-527146f29e",F=["./", "asiya/", "aya/", "manifest.webmanifest", "icon-180.png", "icon-192.png", "img/aya.svg", "img/asiya.svg", "fonts/baloo-500.woff2", "fonts/baloo-700.woff2", "fonts/baloo-800.woff2"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("kids-")&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||!r.url.startsWith(registration.scope))return;
 e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,b)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||Response.error())))});
