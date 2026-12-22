// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Multiple browsers/tags in playwright typescripts', async ({ page, browser }) => {
    console.log("Test execution started...");
    // Go to URL
    await page.goto('https://www.google.com/');

    //Search with keywords
    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');

    // //Click on the playlist
    // await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

    // //Validate the web page title
    // await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');

    // New browser session
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();

    console.log("Test execution started...");
    // Go to URL
    await page2.goto('https://www.google.com/');

    //Search with keywords
    await page2.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page2.getByRole('combobox', { name: 'Search' }).press('Enter');

    // //Click on the playlist
    // await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

    // //Validate the web page title
    // await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');

    //Create new tabs
    const newTab = await context2.newPage();
    await newTab.goto('https://www.google.com/');

    //Search with keywords
    await newTab.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await newTab.getByRole('combobox', { name: 'Search' }).press('Enter');


})
