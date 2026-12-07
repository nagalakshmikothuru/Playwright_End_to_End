import { Page, FrameLocator } from '@playwright/test';
import { frames_URL, firstFrame_URL } from '../config/env';

export class FramePage {

    constructor(private page: Page) {}

    // Frame Locators
    frame1 = () => this.page.frame({ url: /frame_1/ });

    frame2: FrameLocator = this.page.frameLocator('frame[src="frame_2.html"]');

    frame3: FrameLocator = this.page.frameLocator('frame[src="frame_3.html"]');

    childFrame3: FrameLocator = this.frame3.frameLocator('iframe');

    async navigate() {
        await this.page.goto(frames_URL);
    }

    async getFrameCount(): Promise<number> {
        return this.page.frames().length;
    }

    async enterTextInFrame1(text: string) {
        const frame = this.frame1();
        if (frame) {
            await frame.locator("input[name='mytext1']").fill(text);
        }
    }

    async enterTextInFrame2(text: string) {
        await this.frame2.locator("input[name='mytext2']").fill(text);
    }

    async enterTextInFrame3(text: string) {
        await this.frame3.locator("input[name='mytext3']").fill(text);
    }

    async enterTextInChildFrame3(text: string) {
        await this.childFrame3
            .locator("input[aria-label='Other response']")
            .fill(text);
    }

    async getFrame1Text(): Promise<string> {
        const frame = this.frame1();
        return await frame!.locator("input[name='mytext1']").inputValue();
    }

    async getFrame2Text(): Promise<string> {
        return await this.frame2
            .locator("input[name='mytext2']")
            .inputValue();
    }

    async getFrame3Text(): Promise<string> {
        return await this.frame3
            .locator("input[name='mytext3']")
            .inputValue();
    }

    async getChildFrame3Text(): Promise<string> {
        return await this.childFrame3
            .locator("input[aria-label='Other response']")
            .inputValue();
    }
}