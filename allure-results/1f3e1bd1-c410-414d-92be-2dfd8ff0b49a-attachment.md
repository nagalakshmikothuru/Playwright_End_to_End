# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Frames.spec.ts >> Frames Test
- Location: tests\Frames.spec.ts:3:1

# Error details

```
Error: expect(locator).toBeChecked() failed

Locator: locator('frame[src="frame_3.html"]').contentFrame().locator('iframe').contentFrame().getByLabel('child3Frame')
Expected: checked
Error: element(s) not found

Call log:
  - Expect "toBeChecked" locator('frame[src="frame_3.html"]').contentFrame().locator('iframe').contentFrame().getByLabel('child3Frame') with timeout 5000ms
  - waiting for locator('frame[src="frame_3.html"]').contentFrame().locator('iframe').contentFrame().getByLabel('child3Frame')
  - Test ended.

```

```yaml
- iframe
- iframe
- iframe
- iframe
- iframe
```

# Test source

```ts
  1  | import {test, expect, Locator, Frame} from '@playwright/test';
  2  | 
  3  | test('Frames Test', async ({page}) => {
  4  | 
  5  |       await page.goto('https://ui.vision/demo/webtest/frames/');
  6  | 
  7  |    //total number of frames
  8  |     const frameCount : number = await page.frames().length;
  9  |     console.log('Total number of frames : ' + frameCount);
  10 | 
  11 |     
  12 | 
  13 | 
  14 | //Third Frame with Locator
  15 | const frame3 = page.frameLocator('frame[src="frame_3.html"]');
  16 | if(frame3)
  17 | {
  18 |     frame3.locator("input[name='mytext3']").fill("Welcome to Frame 3");
  19 |     await page.waitForTimeout(3000);
  20 |     expect(await frame3.locator("input[name='mytext3']").inputValue()).toBe("Welcome to Frame 3");
  21 | }
  22 | else
  23 | {
  24 |     console.log("Frame 3 is not found");
  25 | }
  26 | 
  27 | //Child frame inside frame 3
  28 | const child3Frame =frame3.frameLocator("iframe");
  29 | if(child3Frame)
  30 | {
  31 |     child3Frame.locator("input[aria-label='Other response']").fill("Welcome to Child Frame 3");
  32 |     
  33 |     await page.waitForTimeout(3000);
  34 |     expect(await child3Frame.locator("input[aria-label='Other response']").inputValue()).toBe("Welcome to Child Frame 3");
  35 | 
  36 |     child3Frame.getByLabel("child3Frame").check();
> 37 |     expect(await child3Frame.getByLabel("child3Frame")).toBeChecked();
     |                                                         ^ Error: expect(locator).toBeChecked() failed
  38 | 
  39 | }
  40 | else
  41 | {
  42 |     console.log("Child Frame 3 is not found");
  43 | }
  44 | 
  45 | 
  46 | 
  47 | })
```