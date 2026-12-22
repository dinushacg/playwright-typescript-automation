// Import playwright module
import { test, expect } from '@playwright/test'

test.beforeAll(async() => {
    console.log(`Running before all Tests.....`);
});

test.beforeEach(async({ page }) => {
    console.log(`Running before each Tests.....`);
    await page.goto('https://www.google.com/');

});

test.afterEach(async() => {
    console.log(`Running after each Tests.....`);
});

test.afterAll(async() => {
    console.log(`Running after all Tests.....`);
});

// Write a test
test('Test 1', async ({ page }) => {
    console.log('Test1 execution started...');
    // Go to URL
    //await page.goto('https://www.google.com/');

    // //Search with keywords
    // await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    // await page.getByRole('combobox', { name: 'Search' }).press('Enter');

    // //Click on the playlist
    // await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

    // //Validate the web page title
    // await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
})

// Write a test
test('Test 2', async ({ page }) => {
    console.log('Test2 execution started...');
    // Go to URL
    //await page.goto('https://www.google.com/');

    // //Search with keywords
    // await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    // await page.getByRole('combobox', { name: 'Search' }).press('Enter');

    // //Click on the playlist
    // await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

    // //Validate the web page title
    // await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
})


