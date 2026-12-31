self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.includes('/f/'))e.respondWith(caches.open('deck').then(c=>c.match(u.pathname)).then(r=>r||fetch(e.request)));
else if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.open('deck').then(c=>c.match('index')).then(r=>r||Response.error())))});
