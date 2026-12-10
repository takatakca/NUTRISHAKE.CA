import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import pg from 'pg';
import {readFileSync} from 'node:fs';
import {createCustomerService} from '../server/customer-service.mjs';
if(process.env.NUTRI_ISOLATED_TEST!=='yes'||!process.env.DATABASE_URL?.includes('@127.0.0.1:5432/nutri_test'))throw Error('isolated database required');
const pool=new pg.Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:true}});
const service=createCustomerService();
const hash=s=>createHash('sha256').update(s).digest('hex');
const a='a'.repeat(64),b='b'.repeat(64),expired='c'.repeat(64);
try{
 await pool.query(readFileSync(new URL('../db/schema.sql',import.meta.url),'utf8'));
 await pool.query("INSERT INTO locations(id,name,street,postal_code) VALUES ('ndg','NDG','test','test')");
 for(const [email,raw,expiry] of [['a@example.invalid',a,'1 day'],['b@example.invalid',b,'1 day'],['c@example.invalid',expired,'-1 day']]){
 const r=await pool.query("INSERT INTO customers(email,locale,verified_at) VALUES($1,'fr',now()) RETURNING id",[email]);
 await pool.query("INSERT INTO customer_sessions(token_hash,customer_id,expires_at) VALUES($1,$2,now()+$3::interval)",[hash(raw),r.rows[0].id,expiry]);}
 const data={label:'Test',location:'ndg',channel:'pickup',items:[{itemId:'pizza-napolitaine',format:'10"',quantity:2}]};
 assert.equal((await service.createSavedOrder(undefined,data)).status,401);
 assert.equal((await service.createSavedOrder(expired,data)).status,401);
 assert.equal((await service.createSavedOrder(a,{...data,items:[{itemId:'unknown',quantity:1}]})).status,400);
 const saved=await service.createSavedOrder(a,data);assert.equal(saved.status,201);
 assert.equal((await service.savedOrders(a))[0].id,saved.id);
 assert.deepEqual(await service.savedOrders(b),[]);
 assert.equal(await service.savedOrders(expired),null);
 assert.equal(await service.deleteSavedOrder(b,saved.id),false);
 assert.equal((await service.savedOrders(a)).length,1);
 assert.equal(await service.deleteSavedOrder(a,saved.id),true);
 assert.deepEqual(await service.savedOrders(a),[]);
 assert.equal((await pool.query('SELECT count(*)::int AS n FROM customer_order_favorite_items')).rows[0].n,0);
 console.log('PostgreSQL saved order isolation passed');
}finally{await service.close();await pool.end();}
