# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: FileUpload.spec.ts >> file upload
- Location: tests\FileUpload.spec.ts:3:1

# Error details

```
ReferenceError: xs is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - heading "File Upload Results" [level=1] [ref=f1e2]
  - paragraph [ref=f1e3]: "You've uploaded a file. Your notes on the file were:"
  - blockquote
  - paragraph [ref=f1e4]: "The file's contents are:"
  - generic [ref=f1e5]: file upload
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test('file upload', async({page}) =>{
  4  |  await page.goto('https://cgi-lib.berkeley.edu/ex/fup.html');
  5  | 
  6  |  const fileUploadInput = await page.locator("input[name='upfile']");
  7  |  expect(await fileUploadInput.isVisible()).toBeTruthy();
  8  | await page.waitForTimeout(6000);
  9  |  fileUploadInput.setInputFiles('fileUpload.txt');
  10 | await page.waitForTimeout(6000);
  11 | await page.locator("input[value='Press']").click();
  12 | await page.waitForSelector("p:nth-child(2)");
> 13 | expect(await page.locator("p:nth-child(2)").textContent()).toContain("You've uploaded a file.");xs  
     |                                                                                                 ^ ReferenceError: xs is not defined
  14 | await page.waitForTimeout(3000);
  15 | //deselect the file after upload
  16 | //Go back to the file upload page
  17 | await page.goBack();
  18 | await fileUploadInput.setInputFiles([]);
  19 | await page.waitForTimeout(3000);
  20 | //await page.pause();
  21 | 
  22 | })
```