// Run only inside the authorized production environment. No customer data or secrets printed.
import pg from 'pg';
import nodemailer from 'nodemailer';
import { randomUUID } from 'node:crypto';
const req=n=>{if(!process.env[n])throw Error('Missing '+n);return process.env[n]};
const pool=new pg.Pool({connectionString:req('DATABASE_URL'),ssl:{rejectUnauthorized:true},connectionTimeoutMillis:10000});
try {
 const r=await pool.query("SELECT 1 AS connected, (SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()) AS tls, to_regclass('customers') IS NOT NULL AS customers, to_regclass('customer_sessions') IS NOT NULL AS sessions, to_regclass('customer_verification_tokens') IS NOT NULL AS tokens");
 const proof=r.rows[0];console.log(JSON.stringify({postgresql:proof}));
 if(!proof.tls||!proof.customers||!proof.sessions||!proof.tokens)throw Error('PostgreSQL prerequisites missing');
 const port=Number(req('SMTP_PORT'));if(![465,587].includes(port))throw Error('Unsupported SMTP port');
 const transport=nodemailer.createTransport({host:req('SMTP_HOST'),port,secure:port===465,requireTLS:true,tls:{rejectUnauthorized:true,minVersion:'TLSv1.2'},auth:{user:req('SMTP_USER'),pass:req('SMTP_PASSWORD')},connectionTimeout:10000});
 try {await transport.verify();console.log('SMTP authentication verified; receipt not yet proven');
 if(process.argv.includes('--send')){const id=randomUUID();const result=await transport.sendMail({from:req('SMTP_FROM'),to:req('PROOF_RECIPIENT'),subject:'NutriShake SMTP proof '+id,text:'Production transport verification '+id});console.log(JSON.stringify({proofId:id,acceptedCount:result.accepted.length,messageId:result.messageId,receiptVerified:false}));if(!result.accepted.length)throw Error('No accepted recipient');}
 }finally{transport.close();}
}finally{await pool.end();}
