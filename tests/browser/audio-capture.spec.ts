import {test,expect} from '@playwright/test';
test.use({launchOptions:{args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}});

test('consented in-person microphone recording stays in the browser',async({page,context})=>{
 test.setTimeout(90000);await context.grantPermissions(['microphone']);const uploads:string[]=[];page.on('request',request=>{if(request.method()!=='GET'||request.postData())uploads.push(request.url())});
 await page.goto('/intake');await page.getByText('Upload a chat export, screenshot or voice note').click();await page.getByText('Have a supplier voice note or recording?').click();
 await expect(page.getByRole('button',{name:'Record with microphone'})).toBeDisabled();await page.getByLabel('Confirm audio recording consent').check();await page.getByRole('button',{name:'Record with microphone'}).click();await expect(page.getByRole('status')).toContainText('Recording in this browser');await page.waitForTimeout(1200);await page.getByRole('button',{name:/Stop recording/}).click();
 await expect(page.getByRole('status')).toContainText('Audio is ready to play',{timeout:10000});await expect(page.getByLabel('Play your audio recording')).toBeVisible();await expect(page.getByText(/in-person-conversation.webm/)).toBeVisible();expect(uploads).toEqual([]);
});
