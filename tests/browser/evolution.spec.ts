import {test,expect,type Page} from '@playwright/test';
import path from 'node:path';
async function navigate(page:Page,label:string){const link=page.getByRole('link',{name:label,exact:true});if(!await link.isVisible())await page.getByRole('button',{name:/navigation/}).click();await link.click()}

test('multipage navigation reaches intake, results, resolution and demo',async({page})=>{
 await page.goto('/');await expect(page.getByRole('heading',{name:'Know what was agreed before you pay.'})).toBeVisible();
 await navigate(page,'Review Intake');await expect(page.getByRole('heading',{name:'Add the conversation and invoice.'})).toBeVisible();
 await navigate(page,'Review Results');await expect(page.getByText(/No review is active yet/)).toBeVisible();
 await navigate(page,'Resolution');await expect(page.getByText(/No current review/)).toBeVisible();
 await navigate(page,'Demo');await expect(page.getByText('RECORDED · NO MODEL CALLS')).toBeVisible();
});

test('recorded OpenUI demo actions use synthetic evidence and make no API calls',async({page})=>{
 const apiCalls:string[]=[];page.on('request',request=>{if(new URL(request.url()).pathname.startsWith('/api/'))apiCalls.push(request.url())});
 await page.goto('/demo');await expect(page.getByText(/earlier live tests/)).toBeVisible();
 await page.getByRole('button',{name:/Select Discount/}).click();await expect(page.getByRole('status').filter({hasText:'Selected evidence: discount'})).toBeVisible();
 await page.getByRole('button',{name:/Supplier-only change/}).click();await expect(page.getByText('Review required · no confirmed total claim')).toBeVisible();
 await page.getByRole('button',{name:'Clarify delivery'}).click();await expect(page.getByRole('status').filter({hasText:'Evidence · delivery'})).toBeVisible();expect(apiCalls).toEqual([]);
});

test('desktop home and mobile intake screenshots',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});await page.goto('/');await page.screenshot({path:path.join(process.cwd(),'evidence/evolution-desktop.png'),fullPage:true});
 await page.setViewportSize({width:390,height:844});await page.goto('/intake');await page.screenshot({path:path.join(process.cwd(),'evidence/evolution-mobile.png'),fullPage:true});
 const size=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth}));expect(size.width).toBeLessThanOrEqual(size.viewport);
});
