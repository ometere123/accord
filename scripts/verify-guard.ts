import {randomUUID} from 'node:crypto';
import {Redis} from '@upstash/redis';
import {reserveProviderCall} from '../lib/server-guard';

if(process.env.NODE_ENV==='production')throw Error('Run this cleanup-safe verifier outside the production runtime.');
if(!process.env.UPSTASH_REDIS_REST_URL||!process.env.UPSTASH_REDIS_REST_TOKEN)throw Error('Upstash credentials are unavailable.');
const redis=new Redis({url:process.env.UPSTASH_REDIS_REST_URL,token:process.env.UPSTASH_REDIS_REST_TOKEN});
const prefix=`accord:test:spend-guard:${randomUUID()}`;
async function run(visitor:string,digest:string,limits={visitorDailyLimit:3,globalDailyLimit:20,cumulativeLimit:50}){return reserveProviderCall(visitor,digest,{namespace:prefix,...limits})}
async function check(name:string,ok:boolean){if(!ok)throw Error(`Guard assertion failed: ${name}`)}
try{
 const duplicates=await Promise.all(Array.from({length:12},()=>run('same-visitor','same-digest',{visitorDailyLimit:3,globalDailyLimit:20,cumulativeLimit:50})));
 await check('atomic duplicate reservation',duplicates.filter(x=>x.allowed).length===1);
 const perVisitor=await Promise.all(Array.from({length:6},(_,i)=>run('visitor-cap',`unique-${i}`,{visitorDailyLimit:3,globalDailyLimit:20,cumulativeLimit:50})));
 await check('per-visitor daily cap',perVisitor.filter(x=>x.allowed).length===3);
 const shared=await Promise.all(Array.from({length:10},(_,i)=>run(`visitor-${i}`,`shared-${i}`,{visitorDailyLimit:3,globalDailyLimit:4,cumulativeLimit:20})));
 await check('global daily cap',shared.filter(x=>x.allowed).length===4);
 const cumulative=await Promise.all(Array.from({length:8},(_,i)=>run(`lifetime-${i}`,`lifetime-${i}`,{visitorDailyLimit:3,globalDailyLimit:20,cumulativeLimit:5})));
 await check('cumulative owner allowance',cumulative.filter(x=>x.allowed).length===5);
 const replay=await run('failed-provider','same-attempt',{visitorDailyLimit:3,globalDailyLimit:20,cumulativeLimit:50});
 const replayed=await run('failed-provider','same-attempt',{visitorDailyLimit:3,globalDailyLimit:20,cumulativeLimit:50});
 await check('failed attempt remains counted and deduplicated',replay.allowed&&!replayed.allowed);
 console.log(JSON.stringify({atomicDuplicateReservations:1,simultaneousDuplicateAttempts:12,visitorDailyCapPass:true,globalDailyCapPass:true,cumulativeAllowancePass:true,failedAttemptRetained:true,providerCalls:0}));
}finally{
 let cursor='0';do{const scan=await redis.scan(cursor,{match:`${prefix}:*`,count:100});cursor=scan[0];if(scan[1].length)await redis.del(...scan[1])}while(cursor!=='0');
}
