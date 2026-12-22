// Import playwright module
import { test, expect } from '@playwright/test'

test.describe('SmokeTesting', () => {
    // Write a test
    test('Test 1', async ({ page }) => {
        //console.log("Test execution started...");
        // Go to URL
        await page.goto('https://www.google.com/');

        //Search with keywords
        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');

        // //Click on the playlist
        // await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

        // //Validate the web page title
        // await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
    })
});

test.describe('RegressionTesting', () => {
    // Write a test
    test('Test 2', async ({ page }) => {
        //console.log("Test execution started...");
        // Go to URL
        await page.goto('https://www.google.com/');

        //Search with keywords
        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');

        // //Click on the playlist
        // await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

        // //Validate the web page title
        // await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
    })

    // Write a test
    test('Test 3', async ({ page }) => {
        //console.log("Test execution started...");
        // Go to URL
        await page.goto('https://www.google.com/');

        //Search with keywords
        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');

        // //Click on the playlist
        // await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

        // //Validate the web page title
        // await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
    })

    //Write a test
    test('Test 4', async ({ page }) => {
        //console.log("Test execution started...");
        // Go to URL
        await page.goto('https://www.google.com/');

        //Search with keywords
        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');

        //Click on the playlist
        await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

        //Validate the web page title
        await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
    })

});



