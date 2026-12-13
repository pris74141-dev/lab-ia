self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.mode!=='navigate')return;
 // Always fetch navigations online; never store authenticated pages or media.
 e.respondWith((async()=>{
  try{return await fetch(e.request,{cache:'no-store'});}
  catch{
   try{return await fetch(e.request);}
   catch{
    return new Response('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LAB Academy</title></head><body style="margin:0;background:#090711;color:#f8f5ff;font:16px system-ui;padding:32px"><h1 style="color:#c18aff">LAB Academy</h1><h2>Não foi possível conectar</h2><p>Confira sua conexão com a internet e tente abrir novamente.</p><a href="" onclick="location.reload();return false" style="display:inline-block;padding:14px 22px;background:#8546db;color:white;border-radius:12px;text-decoration:none">Tentar novamente</a></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
   }
  }
 })());
});
