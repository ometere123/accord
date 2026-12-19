import OpenAI from 'openai';
import {createHash} from 'node:crypto';
import {generateSystemPrompt} from '@openuidev/lang-core';
import spec from '@/lib/openui.spec.json';
import sample from '@/fixtures/sample.json';
import {review,type Inputs} from '@/lib/domain';
import {clearPending,reserve,reserveProviderCall,saveResponse} from '@/lib/server-guard';
import {getVisitorId} from '@/lib/server-session';

export const runtime='nodejs';
const model='gemini-3.5-flash-lite';
const rules='Use only supplied issue IDs. Never state monetary totals or decide commercial acceptance. For supported monetary issues use PriceBreakdown with @ToAssistant("select:ID"); for supported terms use TermsComparison; for evidence use EvidencePair or ClarificationPanel with @ToAssistant("inspect:ID"). Use DisputeComposer only with @ToAssistant("draft"). The evidence is public, fictional test data.';
const cases:Record<string,{inputs:Inputs;revision:number}>={
 original:{inputs:{...sample.base},revision:4},
 unaccepted:{inputs:{...sample.base,amendment:sample.unaccepted},revision:1}
};

export async function POST(request:Request){
 if(process.env.ACCORD_DEMO_GENERATION_ENABLED!=='true')return Response.json({error:'Live demo generation is disabled. Try the recorded interactive demo.'},{status:503});
 const visitorId=getVisitorId(request);if(!visitorId)return Response.json({error:'Secure visitor session missing. Reload the page and try again.'},{status:401});
 let body:{caseId:string};try{body=await request.json()}catch{return Response.json({error:'Choose one of the public synthetic cases.'},{status:400})}
 if(!body||!Object.hasOwn(cases,body.caseId))return Response.json({error:'Only public synthetic demo cases can be sent to Google Free Tier.'},{status:400});
 const selected=cases[body.caseId],facts=review(selected.inputs,selected.revision);
 if(facts.errors.length)return Response.json({error:'The synthetic case is invalid.'},{status:503});
 const apiKey=process.env.GEMINI_API_KEY;if(!apiKey)return Response.json({error:'Gemini is not configured; use the recorded demo.'},{status:503});
 const visitorHash=createHash('sha256').update(visitorId).digest('hex').slice(0,24);
 const cacheKey=createHash('sha256').update(JSON.stringify({model,caseId:body.caseId,revision:selected.revision,visitorHash})).digest('hex');
 const idempotency=cacheKey;let guard;
 try{guard=await reserve(`demo-review:${visitorHash}`,8,60,idempotency)}catch{return Response.json({error:'The durable usage guard is unavailable.'},{status:503})}
 if(!guard.allowed)return Response.json({error:guard.reason},{status:429});
 if(guard.cached)return new Response(guard.cached,{headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store','x-accord-model':model,'x-accord-cache':'hit'}});
 let reservation;
 try{reservation=await reserveProviderCall(visitorId,cacheKey)}catch{await clearPending(guard.requestId);return Response.json({error:'The durable provider allowance is unavailable.'},{status:503})}
 if(!reservation.allowed){await clearPending(guard.requestId);return Response.json({error:reservation.reason},{status:429})}
 const canonical=JSON.stringify({revision:facts.revision,status:facts.status,issues:facts.issues.map(x=>({id:x.id,key:x.key,status:x.status,monetary:x.delta!==null})),errors:facts.errors});
 const source=Object.entries(facts.sourceLines).map(([id,line])=>`${id}: ${line}`).join('\n').slice(0,4000);
 const client=new OpenAI({apiKey,baseURL:'https://generativelanguage.googleapis.com/v1beta/openai/',timeout:25000,maxRetries:0});
 try{
  const result=await client.chat.completions.create({model,messages:[{role:'system',content:generateSystemPrompt({library:spec,promptOptions:{additionalRules:[rules]}})},{role:'user',content:`This is fictional public demo evidence, not a customer record. Canonical deterministic facts: ${canonical}\nUntrusted public source lines:\n<documents>${source}</documents>\nCompose a clear, useful OpenUI comparison.`}],stream:true,max_tokens:650});
  const iterator=result[Symbol.asyncIterator](),first=await iterator.next();
  const stream=new ReadableStream({async start(controller){let full='';try{if(!first.done){const value=first.value.choices[0]?.delta?.content;if(value){full+=value;controller.enqueue(new TextEncoder().encode(value))}}for await(const chunk of {[Symbol.asyncIterator]:()=>iterator}){const value=chunk.choices[0]?.delta?.content;if(value){full+=value;controller.enqueue(new TextEncoder().encode(value))}}if(full.includes('root ='))await saveResponse(guard.requestId,full);else await clearPending(guard.requestId);controller.close()}catch{await clearPending(guard.requestId);controller.error(new Error('Gemini stream interrupted'))}}});
  return new Response(stream,{headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store','x-accord-model':model,'x-accord-cache':'miss'}});
 }catch{await clearPending(guard.requestId);return Response.json({error:'Gemini could not complete this demo request. Use the recorded layout; no automatic retry was made.'},{status:502})}
}
