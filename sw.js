// 한 번 연 뒤에는 인터넷 없이도 열리게 파일을 저장해 둔다. 이 앱의 파일만 저장하고 사진은 저장하지 않는다
const V='shiftmate2-f64c609e31',FILES=["./", "xlsx.js", "tesseract.min.js", "worker.min.js", "tesseract-core-simd-lstm.wasm.js", "kor.traineddata.gz", "manifest.webmanifest", "icon-180.png", "icon-192.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
// 'shiftmate-'는 한 달만 저장하던 예전 버전이다. 그 화면이 열려 있으면 새 화면으로 한 번 바꿔 준다
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(n=>n.startsWith('shiftmate')&&n!==V),old=k.some(n=>n.startsWith('shiftmate-'));
 await Promise.all(k.map(n=>caches.delete(n)));await self.clients.claim();if(old)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
// 화면은 인터넷이 되면 항상 최신으로 받고, 안 되거나 3초 넘게 걸리면 저장해 둔 것을 쓴다
async function page(){const c=await caches.open(V),old=await c.match('./');
 const net=fetch('./',{cache:'no-cache'}).then(async r=>{if(!r.ok||r.redirected)throw 0;await c.put('./',r.clone());return r});
 if(!old)return net;return Promise.race([net,new Promise(k=>setTimeout(k,3000,old))]).catch(()=>old)}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 // 안드로이드 설치 페이지와 APK는 건드리지 않고 항상 인터넷에서 받는다
 if(new URL(e.request.url).pathname.startsWith(new URL('apk',registration.scope).pathname))return;
 if(e.request.mode==='navigate')return e.respondWith(page());
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
