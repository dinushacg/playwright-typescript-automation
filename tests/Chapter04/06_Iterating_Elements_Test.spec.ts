// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Iterating matching elements in playwright', async ({ page }) => {
    console.log("Test execution started...");
    // Go to URL
    await page.goto('https://github.com/bakkappaN');

    //For of loop
    const repositoryLinks = await page.$$('.repo');
    for (const repositoryLink of repositoryLinks) {
        const text = await repositoryLink.textContent();
        console.log(`Text from 1st loop: ${text}`);
    }

    console.log(`==========================`);

    //For loop using indexes
    for (let index = 0; index < repositoryLinks.length; index++) {
        const text = await repositoryLinks[index].textContent();
        console.log(`Text from 2nd loop: ${text}`);

    }

    console.log(`==========================`);

    //For loop + nth() method
    const repositoryLinks2 = await page.locator('.repo');
    // Count number of matching elements
    const count = await repositoryLinks2.count();
    for (let index = 0; index < count; index++) {
        const text = await repositoryLinks2.nth(index).textContent();
        console.log(`Text from 3rd loop: ${text}`);

    }
})
