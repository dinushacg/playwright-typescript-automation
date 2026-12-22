// Import playwright module
import { test, expect } from '@playwright/test'

import { parse } from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';

//Adding structure for type safety purpose of test data
type TestRecords = {
    Skill2: string,
    Skill2: string
}

const records = parse(
    fs.readFileSync(path.join(__dirname, '../../test-data/qa/testdata.csv')),
    {
    columns: true,
    skipEmptyLines: true
    }
) as TestRecords[]

for (const record of records){
    // Write a test
    test(`Data Driven Testing Using CSV file in Playwright : ${record.Skill2}`, async ({ page }) => {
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
    })
}


