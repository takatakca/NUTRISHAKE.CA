import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { createCustomerService } from './customer-service.mjs';
import { customerRoutes } from './customer-routes.mjs';
const root=resolve('dist');
const service=createCustomerService();
const routes=customerRoutes(service);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.xml':'application/xml','.txt':'text/plain','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-Frame-Options','DENY');
 try{
 if(await routes(req,res))return;
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
 const path=decodeURIComponent(new URL(req.url,'https://nutrishake.ca').pathname);
 if(path.startsWith('/api/')){res.writeHead(404);res.end();return;}
 let file=resolve(root,'.'+path);
 if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);res.end();return;}
 let status=200;
 try{if((await stat(file)).isDirectory())file=resolve(file,'index.html');await stat(file);}catch{file=resolve(root,'404.html');status=404;}
 const data=await readFile(file);
 res.writeHead(status,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
 res.end(req.method==='HEAD'?undefined:data);
 }catch{if(!res.headersSent)res.writeHead(500);res.end();}
});
server.requestTimeout=15000;
server.listen(Number(process.env.PORT||3000),'0.0.0.0');
for(const signal of ['SIGTERM','SIGINT'])process.once(signal,()=>server.close(async()=>{await service.close();process.exit(0);}));
