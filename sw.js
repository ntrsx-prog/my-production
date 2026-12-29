const build="d7d93d0955d88b92", files=["icon-192.png","icon-512.png","icon.svg","index-BS6CA6z-.css","index-Bekk7en1.js","index.html","licenses.txt","manifest.json","manrope-cyrillic-wght-normal-CxyjsQmI.woff2","manrope-extra-wght-normal-3zZWPSWo.woff2","manrope-greek-wght-normal-v5EedjdI.woff2","manrope-latin-ext-wght-normal-pZew50i2.woff2","manrope-latin-wght-normal-DJf-PKTH.woff2","manrope-vietnamese-wght-normal-DbIfQeFN.woff2","maskable.png"], integrity={"icon-192.png":"sha256-UYzsFNf+vaQNIF4+FZO22sfBxJn4VEw/oi6qjV/wcT0=","icon-512.png":"sha256-0qvBoWC6N6vK73lsGLzE5WRtwX6ZINXUaQymlgrfPKE=","icon.svg":"sha256-LtK70Bi+DbADHnCYkPXXqNaJDFBkU898+/YDWjqX1jo=","index-BS6CA6z-.css":"sha256-66Ao4LDkIJjAqlqSkCZR9msfH4pmdjstRxjTzeWnmcc=","index-Bekk7en1.js":"sha256-xWTx48EwKhQtQfmCqnUUzPzlJVWzPhNG/DximacJgjw=","index.html":"sha256-QhAVfVlf/XBd1XhCAp/u3RWOsEETn1YPtV/d9Uy5IBc=","licenses.txt":"sha256-UqF0TzMpCP657o/CW/xJt9BzpYiDBjbh7rObn+uAB9E=","manifest.json":"sha256-Szf4NOkqsiOwt3O796twjKbS9LaQLdAgOd2KKq0NLIw=","manrope-cyrillic-wght-normal-CxyjsQmI.woff2":"sha256-sof6iVCprqFEnQlcUf8VJwUXrK2Dl7TM+ic5MmKEJrU=","manrope-extra-wght-normal-3zZWPSWo.woff2":"sha256-MJazbzr4Lj62lQkurLxPTVIcJcMKGWEnNPAOyLWbNTE=","manrope-greek-wght-normal-v5EedjdI.woff2":"sha256-Ln/X1yx1mfI+7HiYePRO0Bdp1jL+wQ0Svm0APIfC1LE=","manrope-latin-ext-wght-normal-pZew50i2.woff2":"sha256-5nZMwk4+3rshsNAdIL3paH+hckwHvifEPyQmRdzlsRw=","manrope-latin-wght-normal-DJf-PKTH.woff2":"sha256-jw1Id76sgsb/nrw+pxkuXnEa7H3W3ONvuC8UYVRMSkY=","manrope-vietnamese-wght-normal-DbIfQeFN.woff2":"sha256-uuxdtcidSlNqjSPy2YLlzzTNcrSaoCBtb9bXo5EEqUQ=","maskable.png":"sha256-CpU+71CxPa6QLkfKVUwQEjrI6hiGWHNZrC4wvD4j3Qg="};
// До согласия владельца даже автоматически активировавшийся worker отдаёт прежнюю сборку.
const root=self.registration.scope
const prefix='production-'+root
const url=file=>new URL(file,root).href
const versions=async()=>caches.open(prefix+'-metadata')
const key=url('.selected')
async function selected(){
 const response=await (await versions()).match(key)
 return response?response.text():null
}
async function setVersion(){
 const meta=await versions()
 await meta.put(key,new Response(build))
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(prefix+build)
 await store.addAll(files.map(file=>new Request(url(file),{cache:'reload',integrity:integrity[file]})))
 if(!await selected())await setVersion()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('message',event=>event.waitUntil((async()=>{
 if(event.data==='status')event.source.postMessage((await selected())===build?'ready':'update')
 if(event.data==='apply'){
  await setVersion()
  await self.skipWaiting()
  event.source.postMessage('restart')
 }
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(root))return
 event.respondWith((async()=>{
  const store=await caches.open(prefix+await selected())
  const target=req.mode==='navigate'?url('index.html'):req.url
  return await store.match(target)??Response.error()
 })())
})
