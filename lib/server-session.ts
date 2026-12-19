import {createHmac,randomUUID,timingSafeEqual} from 'node:crypto';

export const visitorCookieName='accord_visitor';
function signingKey(){return process.env.UPSTASH_REDIS_REST_TOKEN??(process.env.NODE_ENV==='production'?null:'local-only-session-key')}
function signature(id:string,key:string){return createHmac('sha256',key).update(id).digest('base64url')}

export function createVisitorCookie(){
 const key=signingKey();if(!key)throw Error('Secure visitor sessions are not configured');
 const id=randomUUID();return{id,value:`${id}.${signature(id,key)}`};
}

export function getVisitorId(request:Request):string|null{
 const key=signingKey();if(!key)return null;
 const match=request.headers.get('cookie')?.match(/(?:^|;\s*)accord_visitor=([a-f0-9-]{36})\.([A-Za-z0-9_-]{40,50})(?:;|$)/i);
 if(!match)return null;
 const [,id,supplied]=match;const expected=signature(id,key);
 const a=Buffer.from(supplied),b=Buffer.from(expected);
 if(a.length!==b.length||!timingSafeEqual(a,b))return null;
 return id;
}

export function serializeVisitorCookie(value:string){
 const secure=process.env.NODE_ENV==='production'?'; Secure':'';
 return `${visitorCookieName}=${value}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Strict${secure}`;
}
