import {test,expect} from '@playwright/test';
import path from 'node:path';

test('conversation screenshot OCR stays in browser and requires human confirmation',async({page})=>{
 const apiCalls:string[]=[];page.on('request',request=>{if(new URL(request.url()).pathname.startsWith('/api/'))apiCalls.push(request.url())});
 await page.goto('/intake');await page.getByText('Upload a chat export, screenshot or voice note').click();await page.getByText('Read a screenshot or photo').click();
 await page.getByLabel('Conversation screenshot').setInputFiles(path.join(process.cwd(),'fixtures/ocr-whatsapp.png'));
 await expect(page.getByText(/OCR text is editable/)).toBeVisible({timeout:30000});
 const conversation=page.getByRole('textbox',{name:'Conversation'});
 await expect(conversation).toContainText('PO-901',{timeout:90000});
 await expect(conversation).toContainText('delivery is free');
 await expect(conversation).toContainText('[C1]');
 await expect(page.getByText(/OCR text is editable/)).toBeVisible();
 await expect(page.getByText(/Image source: ocr-whatsapp.png/).first()).toBeVisible();
 expect(apiCalls).toEqual([]);
 await expect(page.getByLabel(/I have checked the conversation and invoice/)).not.toBeChecked();
});

test('invoice photograph OCR is local, editable, and cited to its image',async({page})=>{
 const uploads:string[]=[];page.on('request',request=>{if(request.method()!=='GET'||request.postData())uploads.push(request.url())});
 await page.goto('/intake');await page.getByText('Upload a PDF or invoice photo').click();await page.getByText('Choose or take an invoice photo').click();
 await page.getByLabel('Invoice photograph').setInputFiles(path.join(process.cwd(),'fixtures/ocr-invoice.png'));
 const invoice=page.getByRole('textbox',{name:'Invoice'});
 await expect(invoice).toContainText('INV-901',{timeout:90000});
 await expect(invoice).toContainText('318,000');
 await expect(invoice).toContainText('[I1]');
 await expect(page.getByText(/Invoice image source: ocr-invoice.png/).first()).toBeVisible();
 await expect(page.getByLabel(/I have checked the conversation and invoice/)).not.toBeChecked();
 expect(uploads).toEqual([]);
});

test('selectable PDF intake stays in browser and camera capture is available through the file picker',async({page})=>{
 const uploads:string[]=[];page.on('request',request=>{if(request.method()!=='GET'||request.postData())uploads.push(request.url())});
 await page.goto('/intake');await page.getByText('Upload a chat export, screenshot or voice note').click();await page.getByText('Read a screenshot or photo').click();await page.getByText('Upload a PDF or invoice photo').click();await page.getByText('Choose or take an invoice photo').click();
 await expect(page.getByLabel('Conversation screenshot')).toHaveAttribute('capture','environment');
 await expect(page.getByLabel('Invoice photograph')).toHaveAttribute('capture','environment');
 await page.getByLabel('Invoice PDF').setInputFiles(path.join(process.cwd(),'public/sample-invoice.pdf'));
 const invoice=page.getByRole('textbox',{name:'Invoice'});
 await expect(invoice).toContainText('INV-024',{timeout:30000});
 await expect(invoice).toContainText('[P1]');
 await expect(page.getByText(/sample-invoice.pdf · 1 pages/)).toBeVisible();
 expect(uploads).toEqual([]);
});


test('audio is attached and played locally with consent; transcript remains manual',async({page})=>{
 const uploads:string[]=[];page.on('request',request=>{if(request.method()!=='GET'||request.postData())uploads.push(request.url())});await page.goto('/intake');await page.getByText('Upload a chat export, screenshot or voice note').click();await page.getByText('Have a supplier voice note or recording?').click();const audio=page.getByLabel('Conversation audio');await expect(audio).toBeDisabled();await page.getByLabel('Confirm audio recording consent').check();await audio.setInputFiles(path.join(process.cwd(),'fixtures/audio/supplier-en.wav'));await expect(page.getByLabel('Play your audio recording')).toBeVisible();await expect(page.getByText(/cannot transcribe recordings reliably yet/)).toBeVisible();expect(uploads).toEqual([]);
});
