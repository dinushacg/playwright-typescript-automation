// Import playwright module
import { test, expect } from '@playwright/test'

// Write a test
test('Handling Dropdown list in playwright', async ({ page }) => {
    // Go to URL
    //await page.goto('https://www.facebook.com/');
    await page.goto('https://www.websysanytime.com/Web14.php');
    //await page.getByRole('button', {name : 'Create new account'}).click();

    //Select dropdown using value 
    //await page.getByLabel('Select Month').selectOption('3');
    await page.locator('#monthListh3Y').selectOption('3');

    //Select dropdown using visible text
    //await page.getByLabel('Select Month').selectOption('Oct');
    await page.locator('#monthListh3Y').selectOption('October');

    // Validate all options
    //await expect(page.locator('#month > option')).toHaveText(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']);
    await expect(page.locator('#monthListh3Y > option')).toHaveText(['April', 'August', 'December', 'February', 'January', 'July', 'June', 'March', 'May', 'November', 'October', 'September']);

})
