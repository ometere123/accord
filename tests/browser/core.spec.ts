import {test,expect} from '@playwright/test';
test('synthetic controls and revision invalidation',async({page})=>{
 await page.route('**/api/review',route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"Provider mocked unavailable"}'}));
 await page.goto('/');await page.getByRole('button',{name:'Load original sample'}).click();
 await page.getByRole('button',{name:'Review this revision'}).click();
 await expect(page.getByText('NGN 380,000').first()).toBeVisible();
 await page.getByRole('button',{name:'Select issue'}).first().click();
 await page.getByRole('button',{name:'Create draft'}).click();
 await expect(page.getByText('Subject: Request to correct invoice',{exact:false})).toBeVisible();
 await page.getByRole('button',{name:'Accepted amendment',exact:true}).click();
 await expect(page.getByText('Subject: Request to correct invoice',{exact:false})).toHaveCount(0);
 await page.getByRole('button',{name:'Review this revision'}).click();
 await expect(page.getByText('NGN 200,000').first()).toBeVisible();
 await page.getByRole('button',{name:'Unaccepted amendment'}).click();
 await page.getByRole('button',{name:'Review this revision'}).click();
 await expect(page.getByText('Review required · no confirmed total claim')).toBeVisible();
 await page.getByRole('button',{name:'Corrected invoice'}).click();
 await page.getByRole('button',{name:'Review this revision'}).click();
 await expect(page.getByText('Ready for review · no difference')).toBeVisible();
});

test('mobile workspace has no horizontal overflow',async({page})=>{await page.route('**/api/review',route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"Provider mocked unavailable"}'}));await page.setViewportSize({width:390,height:844});await page.goto('/');await page.getByRole('button',{name:'Load original sample'}).click();await page.getByRole('button',{name:'Review this revision'}).click();await expect(page.getByText('NGN 380,000').first()).toBeVisible();const dims=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:innerWidth}));expect(dims.scroll).toBeLessThanOrEqual(dims.viewport)});

test('late generated response cannot restore an older revision',async({page})=>{
 await page.addInitScript(()=>{const original=window.fetch.bind(window);window.fetch=(input,init)=>original(input,init?{...init,signal:undefined}:undefined)});
 let requests=0;
 await page.route('**/api/review',async route=>{
  requests++;
  if(requests===1){await new Promise(resolve=>setTimeout(resolve,500));await route.fulfill({status:200,contentType:'text/plain',body:'root = Stack([PriceBreakdown("discount", @ToAssistant("select:discount"))])'}).catch(()=>{});return}
  await new Promise(resolve=>setTimeout(resolve,1200));
  await route.fulfill({status:200,contentType:'text/plain',body:'root = Stack([ReviewSummary("current-review", 2)])'});
 });
 await page.goto('/');
 await page.getByRole('button',{name:'Load original sample'}).click();
 await page.getByRole('button',{name:'Review this revision'}).click();
 await page.getByRole('button',{name:'Accepted amendment',exact:true}).click();
 await page.getByRole('button',{name:'Review this revision'}).click();
 await page.waitForTimeout(700);
 await expect(page.getByRole('button',{name:/Select Discount/})).toHaveCount(0);
 await expect(page.getByText('Verified review summary')).toBeVisible();
});

test('rendered OpenUI action resolves a current supported issue',async({page})=>{
 await page.route('**/api/review',route=>route.fulfill({status:200,contentType:'text/plain',body:'root = Stack([PriceBreakdown("discount", @ToAssistant("select:discount"))])'}));
 await page.goto('/');
 await page.getByRole('button',{name:'Load original sample'}).click();
 await page.getByRole('button',{name:'Review this revision'}).click();
 await page.getByRole('button',{name:/Select Discount/}).click();
 await expect(page.getByText('1 selected supported issues.')).toBeVisible();
 await expect(page.getByRole('button',{name:'Create draft'})).toBeEnabled();
});

test('custom one-item purchase reaches verified review',async({page})=>{
 await page.route('**/api/review',route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"Provider unavailable"}'}));
 await page.goto('/');
 await page.getByLabel('Quote').fill('Supplier: Oak Ltd\nPurchase: PO-125 | Currency: NGN\n[Q1] 10 desks at NGN 50,000 each');
 await page.getByLabel('Conversation').fill('PO-125\n[S1] Supplier: 10 desks at NGN 50,000, 10% off, delivery free, tax zero, 6-month warranty.\n[B1] Buyer: Confirmed for PO-125: 10 desks at NGN 50,000 each, 10% discount, free delivery, 6-month warranty.');
 await page.getByLabel('Invoice').fill('Issuer: Oak Ltd\nPurchase: PO-125 | Currency: NGN\n[Z1] 10 desks at NGN 50,000 = NGN 500,000\n[Z2] Discount NGN 0\n[Z3] Delivery NGN 0\n[Z4] Tax NGN 0\n[Z5] TOTAL DUE NGN 500,000\n[Z6] Warranty 6 months');
 await page.getByRole('button',{name:'Review this revision'}).click();
 await expect(page.getByText('NGN 50,000').first()).toBeVisible();
 await page.getByRole('button',{name:'Select issue'}).click();
 await page.getByRole('button',{name:'Create draft'}).click();
 await expect(page.getByText('Subject: Request to correct invoice for PO-125',{exact:false})).toBeVisible();
});

test('generated false match cannot override unresolved review',async({page})=>{
 await page.route('**/api/review',route=>route.fulfill({status:200,contentType:'text/plain',body:'root = Stack([MatchSummary("fake"), PriceBreakdown("bogus", @ToAssistant("select:bogus"))])'}));
 await page.goto('/');await page.getByRole('button',{name:'Unaccepted amendment'}).click();await page.getByRole('button',{name:'Review this revision'}).click();
 await expect(page.getByText('Review required · no confirmed total claim')).toBeVisible();
 await expect(page.getByText('Ready for review · verified clean match')).toHaveCount(0);
 await expect(page.getByText('bogus')).toHaveCount(0);
});

test('Monid invoice replacement feeds the comparison',async({page})=>{
 await page.route('**/api/monid/sample',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({mode:'mock',markdown:'Issuer: Cedar Office Supply (fictional)\nPurchase: PO-024 | Currency: NGN\n[I1] 100 model C-1 office chairs at NGN 40,000 = NGN 4,000,000\n[I2] Discount NGN 0\n[I3] Delivery NGN 180,000\n[I4] Tax NGN 0\n[I5] TOTAL DUE NGN 4,180,000\n[I6] Warranty 3 months',runId:'synthetic-mock',costUsd:0,ocrRan:false,cache:'mock'})}));
 await page.route('**/api/review',route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"Provider mocked unavailable"}'}));
 await page.goto('/');await page.getByRole('button',{name:'Load original sample'}).click();await page.getByRole('button',{name:'Extract sample PDF via Monid'}).click();
 await expect(page.getByText(/Monid simulated extraction · run synthetic-mock/)).toBeVisible();
 await page.getByRole('button',{name:'Review this revision'}).click();await expect(page.getByText('NGN 380,000').first()).toBeVisible();
});
