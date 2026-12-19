import {Redis} from '@upstash/redis';
import {createHash} from 'node:crypto';

type GuardResult={allowed:boolean;reason?:string;cached?:string;requestId:string};
type ProviderReservation={allowed:boolean;reason?:string;dailyTotal?:number;visitorDaily?:number;lifetimeTotal?:number};
const memoryWindow=new Map<string,{count:number;expires:number}>();
const memoryIdempotency=new Map<string,string>();
const memoryLocks=new Set<string>();
let redis:Redis|null=null;
function store(){if(redis)return redis;const url=process.env.UPSTASH_REDIS_REST_URL,token=process.env.UPSTASH_REDIS_REST_TOKEN;if(!url||!token)throw Error('Durable request guard is not configured');redis=new Redis({url,token});return redis}
function hash(value:string){return createHash('sha256').update(value).digest('hex')}
export async function reserve(key:string,limit:number,windowSeconds:number,idempotencyKey:string):Promise<GuardResult>{
 // A caller supplied key is advisory only: bind idempotency to the payload so
 // varying headers cannot trigger duplicate paid work for identical requests.
 const requestId=hash(key+idempotencyKey).slice(0,32);
 const idem='accord:idem:'+requestId;
 const window='accord:rate:'+hash(key)+':'+Math.floor(Date.now()/(windowSeconds*1000));
 if(process.env.NODE_ENV!=='production'&&process.env.UPSTASH_REDIS_REST_URL===undefined){const cached=memoryIdempotency.get(idem);if(cached)return {allowed:true,cached,requestId};if(memoryLocks.has(idem))return{allowed:false,reason:'Duplicate request in progress',requestId};const cur=memoryWindow.get(window)??{count:0,expires:Date.now()+windowSeconds*1000};if(cur.count>=limit)return{allowed:false,reason:'Rate limit reached',requestId};cur.count++;memoryWindow.set(window,cur);memoryLocks.add(idem);return{allowed:true,requestId}}
 const client=store();const cached=await client.get<string>(idem);if(cached==='pending')return{allowed:false,reason:'Duplicate request in progress',requestId};if(cached)return{allowed:true,cached,requestId};
 // Reserve the rate slot and idempotency lock together so concurrent retries
 // cannot both spend a slot or start duplicate provider work.
 const result=Number(await client.eval(`if redis.call('EXISTS',KEYS[2])==1 then return -1 end; local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]); end; if n>tonumber(ARGV[2]) then return -2 end; redis.call('SET',KEYS[2],'pending','EX',120); return n`,[window,idem],[windowSeconds,limit]));
 if(result===-1)return{allowed:false,reason:'Duplicate request in progress',requestId};
 if(result===-2)return{allowed:false,reason:'Rate limit reached',requestId};
 return{allowed:true,requestId};
}

const providerReservationLua=`
if redis.call('EXISTS',KEYS[1])==1 then return {0,0,0,0} end
local visitor=tonumber(redis.call('GET',KEYS[2]) or '0')
local daily=tonumber(redis.call('GET',KEYS[3]) or '0')
local total=tonumber(redis.call('GET',KEYS[4]) or '0')
if visitor>=tonumber(ARGV[1]) then return {-1,visitor,daily,total} end
if daily>=tonumber(ARGV[2]) then return {-2,visitor,daily,total} end
if total>=tonumber(ARGV[3]) then return {-3,visitor,daily,total} end
visitor=redis.call('INCR',KEYS[2]);redis.call('EXPIRE',KEYS[2],ARGV[4])
daily=redis.call('INCR',KEYS[3]);redis.call('EXPIRE',KEYS[3],ARGV[4])
total=redis.call('INCR',KEYS[4])
redis.call('SET',KEYS[1],'reserved','EX',ARGV[5])
return {1,visitor,daily,total}
`;

function boundedEnvInt(name:string,fallback:number,minimum:number,maximum:number){
 const value=process.env[name];if(value===undefined||value==='')return fallback;
 const n=Number(value);if(!Number.isSafeInteger(n)||n<minimum||n>maximum)throw Error(`Invalid ${name}`);return n;
}

/** Reserves one real provider attempt. Reservations are never refunded, including failures. */
export async function reserveProviderCall(visitorId:string,requestDigest:string,options?:{namespace:string;visitorDailyLimit:number;globalDailyLimit:number;cumulativeLimit:number}):Promise<ProviderReservation>{
 if(options&&process.env.NODE_ENV==='production')throw Error('Test reservation namespaces are unavailable in production');
 const client=store();
 const isProduction=process.env.VERCEL_ENV==='production'||(process.env.NODE_ENV==='production'&&!process.env.VERCEL_ENV);
 const envRemaining=boundedEnvInt('ACCORD_GEMINI_REMAINING_REQUESTS',7,1,20);
 const visitorDailyLimit=options?.visitorDailyLimit??(isProduction?Math.min(3,boundedEnvInt('ACCORD_PRODUCTION_VISITOR_DAILY_LIMIT',3,1,3)):envRemaining);
 const globalDailyLimit=options?.globalDailyLimit??(isProduction?Math.min(20,boundedEnvInt('ACCORD_PRODUCTION_DAILY_LIMIT',20,1,20)):envRemaining);
 const cumulativeLimit=options?.cumulativeLimit??(isProduction?boundedEnvInt('ACCORD_PRODUCTION_REQUEST_ALLOWANCE',50,1,500):envRemaining);
 const environment=options?.namespace??(process.env.VERCEL_ENV|| (isProduction?'production':'development'));
 const prefix=options?.namespace??`accord:provider:v1:${environment}`;
 const visitor=hash(visitorId),digest=hash(`${visitor}:${requestDigest}`),day=new Date().toISOString().slice(0,10);
 const key=`${prefix}:reservation:${digest}`;
 const result=await client.eval(providerReservationLua,[key,`${prefix}:visitor:${visitor}:${day}`,`${prefix}:daily:${day}`,`${prefix}:total`],[visitorDailyLimit,globalDailyLimit,cumulativeLimit,259200,172800]);
 const row=result as number[];const code=Number(row[0]);
 if(code===1)return{allowed:true,visitorDaily:Number(row[1]),dailyTotal:Number(row[2]),lifetimeTotal:Number(row[3])};
 if(code===0)return{allowed:false,reason:'This provider request was already attempted. Edit the request or use the recorded demo.'};
 if(code===-1)return{allowed:false,reason:'This visitor has used the daily AI allowance. Try the recorded demo or return tomorrow.'};
 if(code===-2)return{allowed:false,reason:'Today’s shared AI allowance has been used. The recorded demo is still available.'};
 if(code===-3)return{allowed:false,reason:'The owner-approved AI request allowance has been used. The recorded demo is still available.'};
 throw Error('Provider reservation returned an invalid result');
}
export async function saveResponse(requestId:string,body:string){const idem='accord:idem:'+requestId;if(process.env.NODE_ENV==='production'||process.env.UPSTASH_REDIS_REST_URL){await store().set(idem,body,{ex:3600})}memoryLocks.delete(idem);memoryIdempotency.set(idem,body)}
export async function clearPending(requestId:string){const idem='accord:idem:'+requestId;memoryLocks.delete(idem);if(process.env.NODE_ENV==='production'||process.env.UPSTASH_REDIS_REST_URL)await store().del(idem)}
