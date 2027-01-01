// 인터넷 없이도 게임을 할 수 있게 모든 파일을 기기에 저장한다. src/deploy.py가 FILES를 채운다.
const FILES={
 "index.html": "7a368399cd2ed7bb",
 "art4/home.webp": "75415420694142d7",
 "art4/i0.webp": "f4d7d474b632f6e8",
 "art4/i1.webp": "6644ca1e9156c796",
 "art4/i10.webp": "129ee8ef64a050d7",
 "art4/i11.webp": "06d0e5ff3972bea5",
 "art4/i12.webp": "6a75dcd683bccd1e",
 "art4/i13.webp": "0f3a91702335d29a",
 "art4/i14.webp": "616d987a93eb9733",
 "art4/i15.webp": "12c1400de3c6f192",
 "art4/i16.webp": "7ab6d30d1f5e46a4",
 "art4/i17.webp": "3b9df76dbc065743",
 "art4/i18.webp": "7ab86c4ee47c7165",
 "art4/i19.webp": "4a18e535eb923729",
 "art4/i2.webp": "05af6a1b7a32809f",
 "art4/i3.webp": "70ffdf44c63c7ba8",
 "art4/i4.webp": "189a0d7021b7ba18",
 "art4/i5.webp": "97853c2e18e1a2f9",
 "art4/i6.webp": "320b7927ec37cb99",
 "art4/i7.webp": "2ecbc625d711219d",
 "art4/i8.webp": "bdfe9e294abb6bc9",
 "art4/i9.webp": "8fee6b6191ef2c1c",
 "art4/items.js": "f0c31b800e5d9288",
 "art4/logo.webp": "3e5a25b1e3fd9af7",
 "art4/room0.webp": "938fbe646096b13a",
 "art4/room1.webp": "695bfcc475f96640",
 "art4/room2.webp": "8396d03d7a477b7e",
 "art4/room3.webp": "869ed69e8db460eb",
 "art4/room4.webp": "7fbf9911eca4b15c",
 "art4/room5.webp": "c46436f867332f18",
 "art4/room6.webp": "6e97871d5024c39a",
 "art4/room7.webp": "abd9dafec083b0e2",
 "art4/ui.webp": "8c88c8581052a8f6",
 "music/home.mp3": "f7d9a2cd6719160d",
 "music/room.mp3": "853e71823d8aa892",
 "app/icon-180.png": "69a3b685e66a8c1d",
 "app/icon-192.png": "c97bfaa5ad827455",
 "app/icon-32.png": "9edb8839148c70da",
 "app/icon-512.png": "a8ef08fea3aaca35",
 "app/jua.woff2": "a5b2b7d4c4e19a52",
 "app/manifest.json": "99422a97d5f7af35",
 "app/offline.js": "e9fac3b430e8dde7"
};
const NAME='mihyeon-game',at=p=>new URL(p+'?h='+FILES[p],registration.scope).href;
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
const tell=async m=>{for(const c of await clients.matchAll({includeUncontrolled:true}))c.postMessage(m)};
// 바뀐 파일만 새로 받는다. 내용이 목록과 다르면(배포가 덜 퍼진 경우) 저장하지 않고 다음에 다시 한다
const load=async()=>{const c=await caches.open(NAME),todo=[];for(const p in FILES)if(!await c.match(at(p)))todo.push(p);
 const all=Object.keys(FILES).length;let left=todo.length,bad=null;
 await Promise.all([0,1,2,3].map(async()=>{let p;while(!bad&&(p=todo.shift()))try{const r=await fetch(at(p),{cache:'no-cache'});if(!r.ok)throw Error(r.status+' '+p);const b=await r.arrayBuffer();if(hex(await crypto.subtle.digest('SHA-256',b))!=FILES[p])throw Error('old '+p);await c.put(at(p),new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||''}}));left--;tell({t:'load',n:all-left,all})}catch(e){bad=e}}));if(bad)throw bad};
addEventListener('install',e=>e.waitUntil(load()));
addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(NAME),keep=new Set(Object.keys(FILES).map(at));for(const r of await c.keys())if(!keep.has(r.url))await c.delete(r);await clients.claim();tell({t:'ready'})})()));
addEventListener('message',e=>{if(e.data=='go')skipWaiting()});
addEventListener('fetch',e=>{const u=new URL(e.request.url),s=registration.scope;if(e.request.method!='GET'||!u.href.startsWith(s))return;const p=decodeURIComponent((u.origin+u.pathname).slice(s.length))||'index.html';if(!FILES[p]||u.searchParams.has('h'))return;e.respondWith(caches.open(NAME).then(c=>c.match(at(p))).then(r=>r||fetch(e.request)))});
