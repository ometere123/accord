import {Redis} from '@upstash/redis';
import {createHash} from 'node:crypto';

type GuardResult={allowed:boolean;reason?:string;cached?:string;requestId:string};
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
export async function saveResponse(requestId:string,body:string){const idem='accord:idem:'+requestId;if(process.env.NODE_ENV==='production'||process.env.UPSTASH_REDIS_REST_URL){await store().set(idem,body,{ex:3600})}memoryLocks.delete(idem);memoryIdempotency.set(idem,body)}
export async function clearPending(requestId:string){const idem='accord:idem:'+requestId;memoryLocks.delete(idem);if(process.env.NODE_ENV==='production'||process.env.UPSTASH_REDIS_REST_URL)await store().del(idem)}
