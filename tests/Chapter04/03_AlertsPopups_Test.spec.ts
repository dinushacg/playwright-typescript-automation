// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Handling Alerts Playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    //To see the and read the message/text in alert window
    page.once('dialog', dialog => {
        dialog.accept();
        console.log(`Alert message is : ${dialog.message()}`);
        console.log(`Dialog type is : ${dialog.type()}`);
    })
    
    await page.getByText('See an example alert', {exact : true}).click();
})

// Write a test
test('Handling Popups Playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    //To see the and read the message/text in popup window
    page.once('dialog', dialog => {
        console.log(`Dialog type is : ${dialog.type()}`);
        // // To click "OK" button
        //dialog.accept();
        // To click "CANCEL" button
        dialog.dismiss();
        console.log(`Popup message is : ${dialog.message()}`);
    })
    
    await page.getByText('See a sample confirm', {exact : true}).click();
})

// Write a test
test('Handling Prompt popups Playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    //To see the and read the message/text in prompt window
    page.once('dialog', async(dialog) => {
        console.log(`Dialog type is : ${dialog.type()}`);
        console.log(`Prompt popup message is : ${dialog.message()}`);
        await dialog.accept('playwright');
    })
    
    await page.getByText('See a sample prompt', {exact : true}).click();
})
