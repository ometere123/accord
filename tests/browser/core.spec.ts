import {test,expect} from '@playwright/test';
test('synthetic controls and revision invalidation',async({page})=>{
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
