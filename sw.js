var CACHE="fk-cache-v1";
var PRE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","fukuoka-map.jpg?v=1","fukuoka-underground.jpg?v=1","fukuoka-daimyo.jpg?v=2","icn-duty.jpg?v=1"];
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(PRE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
function fromCache(req){return caches.match(req).then(function(r){return r||caches.match(req,{ignoreSearch:true})})}
self.addEventListener("fetch",function(e){
 var req=e.request,u=new URL(req.url);
 if(req.method!=="GET"||u.origin!==location.origin)return;
 var isPage=req.mode==="navigate"||/\/(index\.html)?$/.test(u.pathname);
 if(isPage){
  e.respondWith(new Promise(function(res){
   var done=false;
   function useCache(){fromCache("index.html").then(function(r){if(!done){done=true;res(r||fetch(req))}})}
   var t=setTimeout(useCache,4000);
   fetch(req).then(function(r){clearTimeout(t);if(done)return;done=true;var cp=r.clone();caches.open(CACHE).then(function(c){c.put("index.html",cp)});res(r)}).catch(function(){clearTimeout(t);useCache()});
  }));
  return;
 }
 e.respondWith(fromCache(req).then(function(r){
  if(r)return r;
  return fetch(req).then(function(n){if(n&&n.ok){var cp=n.clone();caches.open(CACHE).then(function(c){c.put(req,cp)})}return n});
 }));
});
