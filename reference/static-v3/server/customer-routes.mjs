// Mount on the same HTTPS origin; reverse proxy must enforce TLS.
export function customerRoutes(service) {
 const attempts=new Map();
 const cookie=req=> (req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('__Host-nutri_session='))?.slice('__Host-nutri_session='.length);
 const send=(res,status,data,headers={})=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store',...headers});res.end(JSON.stringify(data));};
 async function body(req){let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>4096)throw new Error('body limit');chunks.push(chunk);}return JSON.parse(Buffer.concat(chunks).toString('utf8'));}
 return async function(req,res){
 const path=new URL(req.url,'https://nutrishake.ca').pathname;
 if(!['/api/customers/register','/api/customers/verify','/api/customers/session','/api/customers/saved-orders'].includes(path))return false;
 try{
 if(path.endsWith('/saved-orders')){if(req.method==='POST'){if(req.headers.origin!=='https://nutrishake.ca'||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')){send(res,403,{error:'origin or content type'});return true;}let data;try{data=await body(req);}catch{send(res,400,{error:'invalid body'});return true;}const result=await service.createSavedOrder(cookie(req),data);send(res,result.status,result.status===201?{id:result.id}:{error:result.status===401?'authentication required':'invalid template'});return true;}if(req.method==='DELETE'){if(req.headers.origin!=='https://nutrishake.ca'||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')){send(res,403,{error:'origin or content type'});return true;}let data;try{data=await body(req);}catch{send(res,400,{error:'invalid body'});return true;}if(typeof data?.id!=='string'||!/^[1-9][0-9]{0,18}$/.test(data.id)||BigInt(data.id)>9223372036854775807n){send(res,400,{error:'invalid id'});return true;}const deleted=await service.deleteSavedOrder(cookie(req),data.id);send(res,deleted===null?401:deleted?200:404,deleted?{deleted:true}:{error:deleted===null?'authentication required':'not found'});return true;}if(req.method!=='GET'){send(res,405,{error:'method'});return true;}const favorites=await service.savedOrders(cookie(req));send(res,favorites===null?401:200,favorites===null?{error:'authentication required'}:{favorites});return true;}
 if(path.endsWith('/session')&&req.method==='GET'){send(res,200,{recognized:await service.recognized(cookie(req))});return true;}
 if(req.method!=='POST'){send(res,405,{error:'method'});return true;}
 if(req.headers.origin!=='https://nutrishake.ca'||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')){send(res,403,{error:'origin or content type'});return true;}
 const now=Date.now();for(const [k,v] of attempts)if(v.until<=now)attempts.delete(k);
 const key=req.socket.remoteAddress||'unknown';const limit=attempts.get(key)||{count:0,until:now+600000};
 if(limit.count>=20||(!attempts.has(key)&&attempts.size>=10000)){send(res,429,{error:'rate limit'});return true;}limit.count++;attempts.set(key,limit);
 let data;try{data=await body(req);}catch{send(res,400,{error:'invalid body'});return true;}
 if(!data||typeof data!=='object'){send(res,400,{error:'invalid body'});return true;}
 if(path.endsWith('/register')){if(typeof data.email!=='string'||data.email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())||!['fr','en','es'].includes(data.locale)){send(res,400,{error:'invalid registration'});return true;}await service.register(data.email,data.locale);send(res,202,{accepted:true});return true;}
 if(path.endsWith('/verify')){const session=await service.verify(data.token);if(!session){send(res,400,{error:'invalid or expired token'});return true;}send(res,200,{recognized:true},{'Set-Cookie':'__Host-nutri_session='+session+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=2592000'});return true;}
 send(res,405,{error:'method'});return true;
 }catch{send(res,503,{error:'service unavailable'});return true;}
 };
}
