// Paths are relative to this file, so the site also works under a subpath.
const name="perio-assets/index-DAS3DVOm.js-assets/index-DykBXHD2.css",base=new URL("./",self.location.href).pathname,
 assets=["","index.html","radio.html","dots.html","pano.html","sample.html","patient.html","assets/index-DAS3DVOm.js","assets/index-DykBXHD2.css"].map(path=>base+path),
 packs=["local/vosk.js","local/cn022.tar.gz"].map(path=>base+path)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(assets)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('perio-')&&key!==name&&key!=='perio-vosk022')await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(url.origin!==location.origin||event.request.method!=='GET')return
 const local=packs.includes(url.pathname)
 if(!local&&!assets.includes(url.pathname))return
 event.respondWith((async()=>{
 const cache=await caches.open(local?'perio-vosk022':name)
 if(event.request.mode==='navigate'){
   try{
     const fresh=await fetch(event.request,{cache:'no-cache'})
     if(fresh.ok)return fresh
   }catch{}
 }
 const saved=await cache.match(url.pathname)
 if(saved)return saved
 const response=await fetch(event.request)
 if(response.ok&&local)await cache.put(url.pathname,response.clone()).catch(()=>{})
 return response
 })())
})
