// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Mouse Actions in Playwrite', async ({ page }) => {
    // Go to URL
    //await page.goto('https://www.google.com/search?q=playwrite+by+testers+talk');
    await page.goto('https://www.bing.com/search?q=playwrite+tester+talk');

    //Left button click
    //await page.getByRole('link', { name : 'Playwright by Testers Talk - YouTube'}).first().click({button : 'left'})

    //Middle button click
    //await page.getByRole('link', { name : 'Playwright by Testers Talk - YouTube'}).first().click({button : 'middle'})

    //Right button click
    //await page.getByRole('link', { name : 'Playwright by Testers Talk - YouTube'}).first().click({button : 'right'})

    //Mouse hover
    //await page.getByLabel('Search using an image').hover();

     //Double click
    await page.getByLabel('Search using an image').dblclick();

})
