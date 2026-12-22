// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Keyboard Actions in Playwrite', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.google.com/');
    //await page.goto('https://www.bing.com/');

    // //Enter Action from keyboard
    // await page.getByLabel('Search', {exact : true}).first().click();
    // await page.getByLabel('Search', {exact : true}).first().fill('Playwrite by testers talk');
    // await page.getByLabel('Search', {exact : true}).first().press('Enter');

    // //Selecting & deleting from keyboard
    // await page.getByLabel('Search', {exact : true}).first().click();
    // await page.keyboard.press('Control+A');
    // await page.keyboard.press('Delete');

    //Press TAB and Enter 
    await page.getByLabel('Search', {exact : true}).first().click();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');

})
