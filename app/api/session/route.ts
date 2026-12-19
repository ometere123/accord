import {createVisitorCookie,getVisitorId,serializeVisitorCookie} from '@/lib/server-session';

export const runtime='nodejs';
export const dynamic='force-dynamic';

export async function GET(request:Request){
 if(getVisitorId(request))return Response.json({ready:true},{headers:{'cache-control':'no-store'}});
 try{
  const visitor=createVisitorCookie();
  return Response.json({ready:true},{headers:{'cache-control':'no-store','set-cookie':serializeVisitorCookie(visitor.value)}});
 }catch{return Response.json({error:'Secure sessions are unavailable. AI assistance is off; local review still works.'},{status:503,headers:{'cache-control':'no-store'}})}
}
