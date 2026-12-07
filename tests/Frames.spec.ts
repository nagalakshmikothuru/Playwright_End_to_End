import {test, expect, Locator, Frame} from '@playwright/test';

test('Frames Test', async ({page}) => {

      await page.goto('https://ui.vision/demo/webtest/frames/');

   //total number of frames
    const frameCount : number = await page.frames().length;
    console.log('Total number of frames : ' + frameCount);

//Third Frame with Locator
const frame3 = page.frameLocator('frame[src="frame_3.html"]');

if(frame3)
{
    frame3.locator("input[name='mytext3']").fill("Welcome to Frame 3");
    await page.waitForTimeout(3000);
    expect(await frame3.locator("input[name='mytext3']").inputValue()).toBe("Welcome to Frame 3");
}
else
{
    console.log("Frame 3 is not found");
}

//Child frame inside frame 3
const child3Frame =frame3.frameLocator("iframe");
if(child3Frame)
{
     child3Frame.locator("input[aria-label='Other response']").fill("Welcome to Child Frame 3");
    await page.waitForTimeout(3000);
    expect(await child3Frame.locator("input[aria-label='Other response']").inputValue()).toBe("Welcome to Child Frame 3");
}
else
{
    console.log("Child Frame 3 is not found");
}

//Frame : 1  with URL
     const frame1: Frame | null = page.frame({
    url: 'https://ui.vision/demo/webtest/frames/frame_1'
  });
if(frame1)
{
   const textbox1  = frame1.locator("input[name='mytext1']");
   textbox1.fill("Welcome to Frame 1");
   await frame1.waitForTimeout(3000);
   expect(await textbox1.inputValue()).toBe("Welcome to Frame 1");
}
else
{
    console.log("Frame 1 is not found");
}


//Second Frame with Locator
const frame2 = page.frameLocator('frame[src="frame_2.html"]');
if(frame2)
{
    frame2.locator("input[name='mytext2']").fill("Welcome to Frame 2");
    await page.waitForTimeout(3000);
    expect(await frame2.locator("input[name='mytext2']").inputValue()).toBe("Welcome to Frame 2");
}
else
{
    console.log("Frame 2 is not found");
}

})