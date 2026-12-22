import { Page } from "@playwright/test";


export class HomePage {

    readonly page: Page;

    readonly searchTextbox: Locator;

    constructor(page: page) {
        this.page = page;

        // Elements
        this.searchTextbox = page.locator('#ti6dpd');
    }

    // Methods
    async goToURL() {
        await this.page.goto(`${process.env.GOOGLE_URL}`);
    }

    async searchWithKeywords(keyword:string) {
        await this.searchTextbox.click();
        await this.searchTextbox.fill(keyword);
        await this.searchTextbox.press('Enter');

    }
}