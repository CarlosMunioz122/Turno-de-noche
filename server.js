'use strict';
const http=require('http'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'index.html'));
http.createServer((q,r)=>{
  if(q.url.startsWith('/healthz')){r.writeHead(200);return r.end('ok')}
  r.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'});r.end(html)
}).listen(process.env.PORT||3000,()=>console.log('Turno de noche en marcha'));
