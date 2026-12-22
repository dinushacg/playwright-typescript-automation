// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Working with checkbox and radio buttons in playwright', async ({ page }) => {
    console.log("Test execution started...");
    // Go to URL
    await page.goto('https://jqueryui.com/checkboxradio/');

    const iframe = await page.frameLocator('[class="demo-frame"]');
    
    // // Radio Button
    // Check the radio button is not selected
    await expect(iframe.locator('[for="radio-1"]')).not.toBeChecked();

    await iframe.locator('[for="radio-1"]').check();

    await expect(iframe.locator('[for="radio-1"]')).toBeChecked();

    // // Checkbox
    // Check the checkbox is not selected
    await expect(iframe.locator('[for="checkbox-1"]')).not.toBeChecked();

    await iframe.locator('[for="checkbox-1"]').check();

    await expect(iframe.locator('[for="checkbox-1"]')).toBeChecked();

})
