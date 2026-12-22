// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Timeouts in Playwright', async ({ page }) => {
    test.setTimeout(1 * 60 * 1000);
    console.log("Test execution started...");
    // Go to URL
    await page.goto('https://www.google.com/');

    //Search with keywords
    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');

    // await page.waitForTimeout(60000);

    // //Click on the playlist
    await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click({timeout : 5000});

    // //Validate the web page title
    await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube', {timeout: 5000});
})
