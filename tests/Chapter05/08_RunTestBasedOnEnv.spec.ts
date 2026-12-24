import { test } from "../../src/fixture/TestFixture";

test ('Page Object Model Test in Palywright', async ({ page, homePage, resultPage, playlistPage, testData}) => {

    console.log('Test execution started...');

    // Create object of homepage
    // const homePage = new HomePage(page);
    await homePage.goToURL();
     await homePage.searchWithKeywords(String(testData.Module1TestData?.Skill1));

    // // Create object of resultpage
    // const resultPage = new ResultPage(page);
    //   await resultPage.clickOnPlaylist(String(testData.Module1TestData?.Skill1))

    // // Create object of playlistpage
    // const playlistPage = new PlaylistPage(page);
    // await playlistPage.validatePageTitle(String(testData.Module1TestData?.Skill1) + '☑️ - YouTube')

    console.log(`Skill : ${String(testData.Module1TestData?.Skill1)}`);
    console.log(`Skill : ${String(testData.Module1TestData?.Skill2)}`);
    console.log(`Skill : ${String(testData.Module1TestData?.Skill3)}`);
});


