import {Page,expect} from "@playwright/test";
import { Keyboard_URL } from "../config/env";

export class KeyBoardPage{

    private page : Page;
    private userNameFiled;
    private submitButton;
    private checkName;

    constructor(page : Page)
    {
        this.page = page;
        this.userNameFiled= this.page.locator('#userName');
        this.submitButton = this.page.locator('#submit');
        this.checkName = this.page.locator("#output div>p[id=name]");
    }

    async goToKeyboardPage()
    {
        await this.page.goto(Keyboard_URL);
    }
    async fillFormUsingKeyboardActions(name:string, email:string,currentAddress:string)
    {
        //Filling the form using keyboard actions
        await this.userNameFiled.fill(name);
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.type(email);
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.type(currentAddress);
        await this.page.keyboard.press('Control+A');
        await this.page.keyboard.press('Control+C');
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.press('Control+V');
        await this.submitButton.click();
        await this.page.waitForTimeout(9000);

    }

    async checkOutputName(name : string)
    {
        await this.checkName.waitFor();
        const nameText = await this.checkName.textContent();
         expect(nameText).toContain(name);
    }
    }