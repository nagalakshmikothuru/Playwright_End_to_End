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

Locator:  locator('frame[src="frame_3.html"]').contentFrame().locator('iframe').contentFrame().getByLabel('I am a human')
Expected: checked
Received: unchecked

Call log:
  - Expect "toBeChecked" locator('frame[src="frame_3.html"]').contentFrame().locator('iframe').contentFrame().getByLabel('I am a human') with timeout 5000ms
  - waiting for locator('frame[src="frame_3.html"]').contentFrame().locator('iframe').contentFrame().getByLabel('I am a human')
    5 × locator resolved to <div id="i9" jsshadow="" role="radio" tabindex="-1" aria-setsize="3" aria-posinset="2" aria-checked="false" jscontroller="D8e5bc" aria-label="I am a human" data-value="I am a human" class="Od2TWd hYsg7c i9xfbb" jsaction="keydown:I481le;dyRcpb:dyRcpb;click:cOuCgd; mousedown:UX7yZ; mouseup:lbsD7e; mouseenter:tfO1Yc; mouseleave:JywGue; focus:AHmuwe; blur:O22p3e; contextmenu:mg9Pef;touchstart:p6p2H; touchmove:FwuNnf; touchend:yfqBxc(preventDefault=true); touchcancel:JMtRjd;">…</div>
      - unexpected value "unchecked"
  - Test ended.

```

```yaml
- radio "I am a human"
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
  35 |  page.pause();
  36 |     await child3Frame.getByText("I am a human").click();
> 37 |     expect( await child3Frame.getByLabel("I am a human")).toBeChecked();
     |                                                           ^ Error: expect(locator).toBeChecked() failed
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