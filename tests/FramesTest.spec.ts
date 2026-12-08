import { test, expect } from '@playwright/test';
import { FramePage } from '../pages/FramePage';

test('Frames Test', async ({ page }) => {

    const framePage = new FramePage(page);

    await framePage.navigate();

    const frameCount = await framePage.getFrameCount();
    console.log(`Total Frames: ${frameCount}`);

    await framePage.enterTextInFrame1('Welcome to Frame 1');
    expect(await framePage.getFrame1Text())
        .toBe('Welcome to Frame 1');

    await framePage.enterTextInFrame2('Welcome to Frame 2');
    expect(await framePage.getFrame2Text())
        .toBe('Welcome to Frame 2');

    await framePage.enterTextInFrame3('Welcome to Frame 3');
    expect(await framePage.getFrame3Text())
        .toBe('Welcome to Frame 3');

    await framePage.enterTextInChildFrame3('Welcome to Child Frame 3');
    expect(await framePage.getChildFrame3Text())
        .toBe('Welcome to Child Frame 3');

});