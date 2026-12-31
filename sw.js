// 한 번 연 뒤에는 인터넷 없이도 열리게 파일을 저장해 둔다. 이 앱의 파일만 저장하고 사진은 저장하지 않는다
const V='shiftmate-5b153ccd87',FILES=["./", "xlsx.js", "tesseract.min.js", "worker.min.js", "tesseract-core-simd-lstm.wasm.js", "kor.traineddata.gz", "manifest.webmanifest", "icon-180.png", "icon-192.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('shiftmate-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
