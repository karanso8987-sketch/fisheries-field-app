const C='fisheries-1673e9f9';
const F=['./','laws.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const OFF='<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>게시판</title><body style="margin:0;padding:64px 24px;text-align:center;word-break:keep-all;font:17px/1.7 -apple-system,Malgun Gothic,sans-serif"><p>인터넷에 연결되지 않아 게시판을 열 수 없습니다.</p><p>법령과 점검항목은 앱에서 그대로 볼 수 있습니다.</p><p><a href="../" style="display:inline-block;margin-top:12px;padding:12px 22px;background:#0b2c54;color:#fff;border-radius:10px;text-decoration:none">앱으로 돌아가기</a></p></body></html>';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fisheries-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  if(e.request.url.startsWith(self.registration.scope+'board')){ if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response(OFF,{headers:{'Content-Type':'text/html; charset=utf-8'}}))); return; }
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||fetch(e.request)));
});
