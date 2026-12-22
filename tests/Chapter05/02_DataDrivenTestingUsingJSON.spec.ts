// Import playwright module
import { test, expect } from '@playwright/test'
import testData from '../../test-data/qa/testdata.json';

//Adding structure for type safety purpose of test data
type TestData = {
    TestDataSet1: {
        Skill1: string,
        Skill2: string
    },
    TestDataSet2: {
        Skill1: string,
        Skill2: string
    },
}
const typedTestData = testData as TestData;

for (const dataSetName in typedTestData) {

    const skill = typedTestData[dataSetName as keyof TestData];

    // Write a test
    test(`Data Driven Testing Using JSON file in Playwright : ${skill.Skill2}`, async ({ page }) => {
        console.log("Test execution started...");
        // Go to URL
        await page.goto('https://www.google.com/');

        //Search with keywords
        await page.getByRole('combobox', { name: 'Search' }).fill(skill.Skill2);
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');

        // //Click on the playlist
        // await page.getByRole('link', { name: skill.skill2 }).first().click();

        // //Validate the web page title
        // await expect(page).toHaveTitle(skill.skill2+' - YouTube');
    })

}


