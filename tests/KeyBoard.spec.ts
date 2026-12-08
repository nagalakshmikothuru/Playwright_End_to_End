import{test,expect}from'@playwright/test';

test.describe('Keyboard actions demo',async()=>{

    test('Keyboard actions test',async({page})=>{

        await page.goto('https://demoqa.com/text-box');

        //Filling the form using keyboard actions.

        //Click on Full Name field.
        await page.locator('#userName').click();
        await page.keyboard.type('');

        //Type name using keyboard
        await page.keyboard.type('John Doe');

        //Press Tab to go to next field
        await page.keyboard.press('Tab');

        //Type Email using keyboard
        await page.keyboard.type('john.doe@example.com');

        //Press Tab to go to next field
        await page.keyboard.press('Tab');

        //type current address using keyboard
        await page.keyboard.type('123 Main St, Anytown, USA');

        //Press key Control + A to select all text in the current field (Address)
        await page.keyboard.press('Control+A');
         await page.keyboard.press('Control+C');

         //Press Tab to go to next field
        await page.keyboard.press('Tab');

          await page.keyboard.press('Control+V');

        //Press Backspace to delete the selected text
       // await page.keyboard.press('Backspace');

       //click on submit button
       await page.locator('#submit').click();
       await page.waitForTimeout(9000);

       

    });
    
});