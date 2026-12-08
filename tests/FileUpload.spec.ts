import {test, expect} from '@playwright/test';

test.skip('file upload', async({page}) =>{
 await page.goto('https://cgi-lib.berkeley.edu/ex/fup.html');

 const fileUploadInput = await page.locator("input[name='upfile']");
 expect(await fileUploadInput.isVisible()).toBeTruthy();
await page.waitForTimeout(6000);

 fileUploadInput.setInputFiles('fileUpload.txt');
await page.waitForTimeout(6000);

await page.locator("input[value='Press']").click();

await page.waitForSelector("p:nth-child(2)");
expect(await page.locator("p:nth-child(2)").textContent()).toContain("You've uploaded a file.");
await page.waitForTimeout(3000);
//deselect the file after upload
//Go back to the file upload page
await page.goBack();
await fileUploadInput.setInputFiles([]);
await page.waitForTimeout(3000);
//await page.pause();

})

test('file upload multiple', async({page}) =>{

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    const fileUploadInput = await page.locator("input[name='filesToUpload']");
    expect(await fileUploadInput.isVisible()).toBeTruthy();
    await page.waitForTimeout(6000);

    fileUploadInput.setInputFiles(['fileUpload.txt', 'utils/fileUpload2.txt']);
    await page.waitForTimeout(6000);

    await page.locator("input[value='Upload Files']").click();
    await page.waitForSelector("h2");
    expect(await page.locator("h2").textContent()).toContain("Files You Selected:");
    await page.waitForTimeout(3000);
   
  
})
