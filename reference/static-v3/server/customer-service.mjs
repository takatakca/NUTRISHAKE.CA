import { randomBytes, createHash } from 'node:crypto';
import pg from 'pg';
import { readFileSync } from 'node:fs';
const catalog=new Map(JSON.parse(readFileSync(new URL('../data/catalogue.json',import.meta.url),'utf8')).items.map(i=>[i.id,i]));
import nodemailer from 'nodemailer';

const required = name => { const value = process.env[name]; if (!value) throw new Error('Missing '+name); return value; };
const hash = value => createHash('sha256').update(value).digest('hex');
const token = () => randomBytes(32).toString('hex');
const origin = 'https://nutrishake.ca';
export function createCustomerService() {
  const pool = new pg.Pool({connectionString:required('DATABASE_URL'),ssl:{rejectUnauthorized:true}});
  const port = Number(required('SMTP_PORT'));
  if (![465,587].includes(port)) throw new Error('Unsupported SMTP port');
  const mail = nodemailer.createTransport({host:required('SMTP_HOST'),port,secure:port===465,requireTLS:true,tls:{rejectUnauthorized:true,minVersion:'TLSv1.2'},auth:{user:required('SMTP_USER'),pass:required('SMTP_PASSWORD')}});
  const from = required('SMTP_FROM');
  return {
    async register(email,locale) {
      if(typeof email!=='string'||email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())||!['fr','en','es'].includes(locale)) throw new Error('Invalid registration');
      email=email.trim().toLowerCase();
      const raw=token();
      const result=await pool.query("WITH c AS (INSERT INTO customers(email,locale) VALUES($1,$2) ON CONFLICT(email) DO UPDATE SET email=EXCLUDED.email RETURNING id) INSERT INTO customer_verification_tokens(token_hash,customer_id,expires_at) SELECT $3,id,now()+interval '15 minutes' FROM c WHERE NOT EXISTS (SELECT 1 FROM customer_verification_tokens t WHERE t.customer_id=c.id AND t.expires_at>now() AND t.consumed_at IS NULL) RETURNING customer_id",[email,locale,hash(raw)]);
      if(!result.rowCount)return;
      const subject={fr:'Confirmez votre adresse courriel',en:'Confirm your email address',es:'Confirma tu correo electrónico'}[locale];
      try { await mail.sendMail({from,to:email,subject,text:subject+'\n'+origin+'/connexion/#'+raw}); }
      catch(e){await pool.query('DELETE FROM customer_verification_tokens WHERE token_hash=$1',[hash(raw)]);throw e;}
    },
    async verify(raw) {
      if(typeof raw!=='string'||!/^[a-f0-9]{64}$/.test(raw))return null;
      const session=token();
      const result=await pool.query("WITH t AS (UPDATE customer_verification_tokens SET consumed_at=now() WHERE token_hash=$1 AND consumed_at IS NULL AND expires_at>now() RETURNING customer_id), c AS (UPDATE customers SET verified_at=COALESCE(verified_at,now()) FROM t WHERE customers.id=t.customer_id RETURNING customers.id) INSERT INTO customer_sessions(token_hash,customer_id,expires_at) SELECT $2,id,now()+interval '30 days' FROM c RETURNING customer_id",[hash(raw),hash(session)]);
      return result.rowCount?session:null;
    },
    async recognized(raw) {
      if(typeof raw!=='string'||!/^[a-f0-9]{64}$/.test(raw))return false;
      const r=await pool.query('SELECT 1 FROM customer_sessions s JOIN customers c ON c.id=s.customer_id WHERE s.token_hash=$1 AND s.expires_at>now() AND c.verified_at IS NOT NULL',[hash(raw)]);
      return r.rowCount===1;
    },
    async savedOrders(raw) {
      if(typeof raw!=='string'||!/^[a-f0-9]{64}$/.test(raw))return null;
      const r=await pool.query("SELECT c.id, COALESCE((SELECT jsonb_agg(jsonb_build_object('id',f.id::text,'label',f.label,'location',f.location_id,'channel',f.channel,'items',(SELECT COALESCE(jsonb_agg(jsonb_build_object('itemId',i.item_id,'format',i.format,'quantity',i.quantity) ORDER BY i.line_no),'[]'::jsonb) FROM customer_order_favorite_items i WHERE i.favorite_id=f.id)) ORDER BY f.id) FROM customer_order_favorites f WHERE f.customer_id=c.id),'[]'::jsonb) AS favorites FROM customer_sessions s JOIN customers c ON c.id=s.customer_id WHERE s.token_hash=$1 AND s.expires_at>now() AND c.verified_at IS NOT NULL",[hash(raw)]);
      return r.rowCount===1?r.rows[0].favorites:null;
    },
    async createSavedOrder(raw,data) {
      if(typeof raw!=='string'||!/^[a-f0-9]{64}$/.test(raw))return {status:401};
      if(typeof data?.label!=='string'||!data.label.trim()||data.label.trim().length>80||!['ndg','saint-leonard'].includes(data.location)||!['pickup','delivery'].includes(data.channel)||!Array.isArray(data.items)||data.items.length<1||data.items.length>20)return {status:400};
      const items=[];
      for(const line of data.items){const item=catalog.get(line?.itemId);if(!item||!Number.isInteger(line.quantity)||line.quantity<1||line.quantity>99)return {status:400};const format=line.format??null;const price=item.formats.length?item.formats.find(f=>f.label===format)?.[data.channel]:format===null?item['price_'+data.channel]:null;if(typeof price!=='number'||!Number.isFinite(price)||price<0)return {status:400};items.push({item_id:item.id,format,quantity:line.quantity});}
      const r=await pool.query("WITH owner AS (SELECT c.id FROM customer_sessions s JOIN customers c ON c.id=s.customer_id WHERE s.token_hash=$1 AND s.expires_at>now() AND c.verified_at IS NOT NULL), saved AS (INSERT INTO customer_order_favorites(customer_id,label,location_id,channel) SELECT o.id,$2,$3,$4 FROM owner o JOIN locations l ON l.id=$3 RETURNING id), lines AS (INSERT INTO customer_order_favorite_items(favorite_id,line_no,item_id,format,quantity) SELECT s.id,x.ordinality::integer,x.item_id,x.format,x.quantity FROM saved s CROSS JOIN ROWS FROM(jsonb_to_recordset($5::jsonb) AS (item_id text,format text,quantity integer)) WITH ORDINALITY AS x RETURNING favorite_id) SELECT EXISTS(SELECT 1 FROM owner) AS authorized,(SELECT id::text FROM saved) AS id",[hash(raw),data.label.trim(),data.location,data.channel,JSON.stringify(items)]);
      return !r.rows[0].authorized?{status:401}:r.rows[0].id?{status:201,id:r.rows[0].id}:{status:400};
    },
    async deleteSavedOrder(raw,id) {
      if(typeof raw!=='string'||!/^[a-f0-9]{64}$/.test(raw))return null;
      const r=await pool.query("WITH owner AS (SELECT c.id FROM customer_sessions s JOIN customers c ON c.id=s.customer_id WHERE s.token_hash=$1 AND s.expires_at>now() AND c.verified_at IS NOT NULL), deleted AS (DELETE FROM customer_order_favorites f USING owner o WHERE f.customer_id=o.id AND f.id=$2::bigint RETURNING f.id) SELECT EXISTS(SELECT 1 FROM owner) AS authorized, EXISTS(SELECT 1 FROM deleted) AS deleted",[hash(raw),id]);
      return r.rows[0].authorized?r.rows[0].deleted:null;
    },
    async close(){await pool.end();mail.close();}
  };
}
