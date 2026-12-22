import { expect, Page } from "@playwright/test";


export class PlaylistPage {

    readonly page: Page;

    constructor(page: page) {
        this.page = page;

        // Elements

    }

    // Methods
    async validatrPageTitle(title:string) {
        await expect(this.page).toHaveTitle(title);
    }
}