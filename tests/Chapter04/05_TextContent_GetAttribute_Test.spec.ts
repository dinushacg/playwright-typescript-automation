// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Get Text and Get Attribute value in playwright', async ({ page }) => {
    console.log("Test execution started...");
    // Go to URL
    await page.goto('https://github.com/bakkappaN');

    // // Method-01
    // const name = await page.locator('[itemprop="name"]').textContent();
    // const finalName = name?.trim();
    // console.log(`Name is : ${finalName}`);

    // // Method-02
    const name = await page.locator('[itemprop="name"]').innerText();
    const finalName = name?.trim();
    console.log(`Name is : ${finalName}`);
    expect(finalName).toBe('Testers Talk');

    const attributeValue = await page.getByTestId('repositories').first().getAttribute('data-selected-links');
    console.log(`Attribute value  is : ${attributeValue}`);
})
