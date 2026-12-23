import { test } from "../../src/fixture/TestFixture";

test ('Page Object Model Test in Palywright', async ({ page, homePage, resultPage, playlistPage}) => {

    console.log('Test execution started...');

    // Create object of homepage
    // const homePage = new HomePage(page);
    await homePage.goToURL();
    await homePage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);

    // // Create object of resultpage
    // const resultPage = new ResultPage(page);
    // await resultPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORDS}`);

    // // Create object of playlistpage
    // const playlistPage = new PlaylistPage(page);
    // await playlistPage.validatrPageTitle(process.env.SEARCH_KEYWORDS + ' ✅ - YouTube');
});


