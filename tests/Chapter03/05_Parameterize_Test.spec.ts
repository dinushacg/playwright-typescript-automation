// Import playwright module
import { test, expect } from '@playwright/test'

const searchKeywords = ['Platwright by Testers Talk', 'Cypress by Testers Talk', 'API Testing by Testers Talk'];

for (const searchKeyword of searchKeywords) {

    // Write a test
    test(`Parameterize Test in Playwright ${searchKeyword}`, async ({ page }) => {
        console.log("Test execution started...");
        // Go to URL
        await page.goto('https://www.google.com/');

        //Search with keywords
        await page.getByRole('combobox', { name: 'Search' }).fill(searchKeyword);
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');

        // //Click on the playlist
        // await page.getByRole('link', { name: searchKeyword }).first().click();

        // //Validate the web page title
        // await expect(page).toHaveTitle(searchKeyword+'- YouTube');
    })
}
