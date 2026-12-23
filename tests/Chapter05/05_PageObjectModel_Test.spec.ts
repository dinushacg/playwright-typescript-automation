// Import playwright module
import { test, expect } from '@playwright/test'
import { HomePage } from '../../src/pages/Homepage';
import { PlaylistPage } from '../../src/pages/PlaylistPage';
import { ResultPage } from '../../src/pages/ResultPage';

test ('Page Object Model Test in Palywright', async ({ page }) => {

    await page.setViewportSize({
        width: 640,
        height:480,
    }),

    console.log('Test execution started...');

    // Create object of homepage
    const homePage = new HomePage(page);
    await homePage.goToURL();
    await homePage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);

    // // Create object of resultpage
    // const resultPage = new ResultPage(page);
    // await resultPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORDS}`);

    // // Create object of playlistpage
    // const playlistPage = new PlaylistPage(page);
    // await playlistPage.validatrPageTitle(process.env.SEARCH_KEYWORDS + ' ✅ - YouTube');
});


