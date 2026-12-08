import {test,expect} from '@playwright/test';
import { FileUploadPage } from '../pages/FileUploadPage';

test.describe('File Upload and remove Tests', () => {

    test('file upload single file', async({page}) =>{
        
        const fileUploadPage = new FileUploadPage(page);

        //navigate to file upload page
        await fileUploadPage.navigateFileUploadPage();

        //check the visibility of file upload input option
        await fileUploadPage.fileUploadVisibilityCheck();

        //upload file
        await fileUploadPage.uploadFileAndClickOnPressButton('fileUpload.txt');

        //verify the file upload success message
        await fileUploadPage.verifyFileUploadSuccessMessage("You've uploaded a file.");

        //Go back to the file upload page
         await page.goBack();

        //deselect the file after upload
        await fileUploadPage.removeUploadedFile();
        await page.waitForTimeout(3000);

    });
});