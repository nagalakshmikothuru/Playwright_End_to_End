# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Frames.spec.ts >> Frames Test
- Location: tests\Frames.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('frame[src="frame_3.html"]').contentFrame().locator('input[name=\'mytext3\']')

```

# Test source

```ts
  1  | import {test, expect, Locator, Frame} from '@playwright/test';
  2  | 
  3  | test('Frames Test', async ({page}) => {
  4  | 
  5  |    //total number of frames
  6  |     const frameCount : number = await page.frames().length;
  7  |     console.log('Total number of frames : ' + frameCount);
  8  | 
  9  |     //Frame : 1  with URL
  10 |      const frame1: Frame | null = page.frame({
  11 |     url: 'https://ui.vision/demo/webtest/frames/frame_1'
  12 |   });
  13 | if(frame1)
  14 | {
  15 |    const textbox1  = frame1.locator("input[name='mytext1']");
  16 |    textbox1.fill("Welcome to Frame 1");
  17 |    await frame1.waitForTimeout(3000);
  18 |    expect(await textbox1.inputValue()).toBe("Welcome to Frame 1");
  19 | }
  20 | else
  21 | {
  22 |     console.log("Frame 1 is not found");
  23 | }
  24 | 
  25 | 
  26 | 
  27 | //Third Frame with Locator
  28 | const frame3 = page.frameLocator('frame[src="frame_3.html"]');
  29 | if(frame3)
  30 | {
> 31 |     frame3.locator("input[name='mytext3']").fill("Welcome to Frame 3");
     |                                             ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  32 |     await page.waitForTimeout(3000);
  33 |     expect(await frame3.locator("input[name='mytext3']").inputValue()).toBe("Welcome to Frame 3");
  34 | }
  35 | else
  36 | {
  37 |     console.log("Frame 3 is not found");
  38 | }
  39 | 
  40 | //Child frame inside frame 3
  41 | const child3Frame =frame3.frameLocator("iframe");
  42 | if(child3Frame)
  43 | {
  44 |     child3Frame.locator("input[aria-label='Other response']").fill("Welcome to Child Frame 3");
  45 |     await page.waitForTimeout(3000);
  46 |     expect(await child3Frame.locator("input[aria-label='Other response']").inputValue()).toBe("Welcome to Child Frame 3");
  47 | }
  48 | else
  49 | {
  50 |     console.log("Child Frame 3 is not found");
  51 | }
  52 | 
  53 | 
  54 | //Second Frame with Locator
  55 | const frame2 = page.frameLocator('frame[src="frame_2.html"]');
  56 | if(frame2)
  57 | {
  58 |     frame2.locator("input[name='mytext2']").fill("Welcome to Frame 2");
  59 |     await page.waitForTimeout(3000);
  60 |     expect(await frame2.locator("input[name='mytext2']").inputValue()).toBe("Welcome to Frame 2");
  61 | }
  62 | else
  63 | {
  64 |     console.log("Frame 2 is not found");
  65 | }
  66 | })
```