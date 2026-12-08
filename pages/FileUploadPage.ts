import {expect,Page} from '@playwright/test';
import { FileUpload_URL } from '../config/env';

export class FileUploadPage {
  private page: Page;
    private fileUploadInput;
    private pressButtonLocator;
    private textToCheckLocator;
   
    constructor (page: Page)
    {
        this.page = page;
        this.fileUploadInput = this.page.locator("input[name='upfile']");
        this.pressButtonLocator=this.page.locator("input[value='Press']");
        this.textToCheckLocator= page.locator("p:nth-child(2)");

    }
    async removeUploadedFile()
    {
        await this.fileUploadInput.setInputFiles([]);
    }

    async verifyFileUploadSuccessMessage(verifyText :string)
    {
        await this.textToCheckLocator.waitFor();
        expect(await this.textToCheckLocator.textContent()).toContain(verifyText);
    }

    async uploadFileAndClickOnPressButton (filepath : string)
    {
        await this.fileUploadInput.setInputFiles(filepath);
        await this.page.waitForTimeout(3000);
        await this.pressButtonLocator.click();
    }
    
    async fileUploadVisibilityCheck()
    {
        expect(await this.fileUploadInput.isVisible()).toBeTruthy();
    }

    async navigateFileUploadPage()
    {
        await this.page.goto(FileUpload_URL);
    }



}