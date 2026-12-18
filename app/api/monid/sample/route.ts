import {createHash} from 'node:crypto';
export const runtime='nodejs';
type MonidResult={mode:'live';markdown:string;runId:string;requestId:string;costUsd:number;ocrRan:boolean;markdownSha256:string};
const base='https://api.monid.ai/v1';
let cached:MonidResult|null=null;
let pending:Promise<MonidResult>|null=null;
let runs=0;
const jsonHeaders=(key:string)=>({'Authorization':`Bearer ${key}`,'Content-Type':'application/json'});
const priced=(value:unknown)=>{const price=value as {type?:string;amount?:{value?:number;currency?:string};per?:number;unit?:string};return price?.type==='PER_UNIT'&&price.amount?.currency==='USD'&&typeof price.amount?.value==='number'&&price.amount.value>0&&price.amount.value<=0.05&&price.per===1&&price.unit==='credit'};
async function extract(key:string,url:string):Promise<MonidResult>{
 const headers=jsonHeaders(key);
 const inspected=await fetch(`${base}/inspect`,{method:'POST',headers,body:JSON.stringify({provider:'context.dev',endpoint:'/parse'}),signal:AbortSignal.timeout(15000)});
 if(!inspected.ok)throw Error('Monid price inspection failed');
 const schema=await inspected.json();
 if(schema.provider!=='context.dev'||schema.endpoint!=='/parse'||!priced(schema.price)||!schema.price?.amount?.notes?.some((note:string)=>note.includes('1 credit per call'))||!schema.input?.body?.required?.includes('file_url'))throw Error('Monid endpoint or pricing changed');
 if(runs>=2)throw Error('Monid local run cap reached');
 runs++;
 const request={provider:'context.dev',endpoint:'/parse',input:{body:{file_url:url,extension:'pdf',ocr:false,includeLinks:true,includeImages:false}}};
 const response=await fetch(`${base}/run`,{method:'POST',headers,body:JSON.stringify(request),signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error(`Monid run failed: HTTP ${response.status}`);
 let run=await response.json();
 if(response.status===202){for(let n=0;n<8&&run.status==='RUNNING';n++){await new Promise(resolve=>setTimeout(resolve,3000));const poll=await fetch(`${base}/runs/${encodeURIComponent(run.runId)}`,{headers,signal:AbortSignal.timeout(15000)});if(!poll.ok)throw Error('Monid run poll failed');run=await poll.json()}}
 if(run.status!=='COMPLETED'||run.providerResponse?.httpStatus!==200||run.output?.success!==true||run.output?.ocr_ran!==false)throw Error('Monid extraction incomplete');
 const cost=run.billing?.reportedCost;
 if(cost?.currency!=='USD'||cost.unit!=='MICRO_DOLLAR'||typeof cost.value!=='number'||cost.value>50000)throw Error('Monid cost could not be verified');
 const link=run.output?.document?.download_link;
 if(typeof link!=='string'||new URL(link).hostname!=='sfs.monid.ai')throw Error('Monid artifact link invalid');
 const artifact=await fetch(link,{signal:AbortSignal.timeout(15000)});
 if(!artifact.ok)throw Error('Monid artifact unavailable');
 const markdown=await artifact.text();
 if(markdown.length>100000||!markdown.includes('INV-024')||!markdown.includes('PO-024'))throw Error('Monid artifact does not match the sample');
 return {mode:'live',markdown,runId:run.runId,requestId:run.output.request_id,costUsd:cost.value/1000000,ocrRan:false,markdownSha256:createHash('sha256').update(markdown).digest('hex')};
}
export async function POST(request:Request){
 if(process.env.NODE_ENV==='production'&&process.env.ACCORD_MONID_ENABLED!=='true')return Response.json({error:'Monid extraction disabled for this deployment'},{status:503});
 const key=process.env.MONID_API_KEY;
 if(!key)return Response.json({error:'Monid key unavailable'},{status:503});
 const url=process.env.ACCORD_SAMPLE_PDF_URL??new URL('/sample-invoice.pdf',request.url).toString();
 if(new URL(url).protocol!=='https:'||!new URL(url).pathname.endsWith('/sample-invoice.pdf'))return Response.json({error:'A public HTTPS sample PDF URL is required'},{status:503});
 if(cached)return Response.json({...cached,cache:'hit'});
 try{pending??=extract(key,url);const result=await pending;cached=result;return Response.json({...result,cache:'miss'})}catch(e){return Response.json({error:e instanceof Error?e.message:'Monid extraction failed'},{status:502})}finally{pending=null}
}
