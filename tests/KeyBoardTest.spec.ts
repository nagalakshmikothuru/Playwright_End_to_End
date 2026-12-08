import {test, expect} from '@playwright/test';
import {KeyBoardPage} from '../pages/KeyBoardPage';

test.describe('Keyboard actions demo', async () => {    
test('Keyboard actions test', async ({ page }) => {

    //go to the keyboard page
    const keyboardPage = new KeyBoardPage(page);
    await keyboardPage.goToKeyboardPage();

    //Filling the form using keyboard actions.
    await keyboardPage.fillFormUsingKeyboardActions('Nagalakshmi',
                                                    'nagalakshmi@example.com',
                                                    '123 Main St, Anytown, USA');

    //Checking the output name
    await keyboardPage.checkOutputName('Nagalakshmi');

})
})