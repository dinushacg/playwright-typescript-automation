// Import playwright module
import { test, expect } from '@playwright/test'

import path from 'path';
import { readExcelFile } from '../../src/utils/ExcelHelper';

const filePath = path.join(__dirname, '../../test-data/qa/TestData.xlsx');

const records = readExcelFile(filePath);

for (const record of records) {
    // Write a test
    test(`Data Driven Testing Using EXCEL file in Playwright : ${record.Skill2}`, async ({ page }) => {
        console.log("Test execution started...");
        // Go to URL
        await page.goto('https://www.google.com/');

        //Search with keywords
        await page.getByRole('combobox', { name: 'Search' }).fill(record.Skill2);
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');

        // //Click on the playlist
        // await page.getByRole('link', { name: record.Skill2 }).first().click();

        // //Validate the web page title
        // await expect(page).toHaveTitle(record.Skill2+' - YouTube');
    });
}


