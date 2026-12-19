import {afterEach,describe,expect,it} from 'vitest';
import {createVisitorCookie,getVisitorId,serializeVisitorCookie} from '../lib/server-session';

const oldToken=process.env.UPSTASH_REDIS_REST_TOKEN;
const oldNodeEnv=process.env.NODE_ENV;
afterEach(()=>{if(oldToken===undefined)delete process.env.UPSTASH_REDIS_REST_TOKEN;else process.env.UPSTASH_REDIS_REST_TOKEN=oldToken;if(oldNodeEnv===undefined)Reflect.deleteProperty(process.env,'NODE_ENV');else Reflect.set(process.env,'NODE_ENV',oldNodeEnv)});

describe('signed visitor session',()=>{
 it('accepts only a correctly signed HttpOnly visitor cookie',()=>{process.env.UPSTASH_REDIS_REST_TOKEN='test-secret-for-session-signing';const visitor=createVisitorCookie();const request=new Request('https://accord.test/api/review',{headers:{cookie:`accord_visitor=${visitor.value}`}});expect(getVisitorId(request)).toBe(visitor.id);expect(serializeVisitorCookie(visitor.value)).toContain('HttpOnly');expect(serializeVisitorCookie(visitor.value)).toContain('SameSite=Strict')});
 it('rejects forged and malformed visitor cookies',()=>{process.env.UPSTASH_REDIS_REST_TOKEN='test-secret-for-session-signing';expect(getVisitorId(new Request('https://accord.test',{headers:{cookie:'accord_visitor=00000000-0000-0000-0000-000000000000.forged'}}))).toBeNull();expect(getVisitorId(new Request('https://accord.test',{headers:{cookie:'accord_visitor=broken'}}))).toBeNull()});
 it('fails closed without a production signing key and marks production cookies Secure',()=>{delete process.env.UPSTASH_REDIS_REST_TOKEN;Reflect.set(process.env,'NODE_ENV','production');expect(()=>createVisitorCookie()).toThrow('Secure visitor sessions are not configured');process.env.UPSTASH_REDIS_REST_TOKEN='test-secret-for-session-signing';const visitor=createVisitorCookie();expect(serializeVisitorCookie(visitor.value)).toContain('; Secure')});
});
