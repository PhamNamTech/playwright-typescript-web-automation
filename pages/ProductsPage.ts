import { type Locator, type Page } from '@playwright/test'

export class ProductsPage {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    getPageTitle(): Locator {
        return this.page.getByTestId("title")
    }

    getProductsItems(): Locator {
        return this.page.getByTestId("inventory-item")
    }
}

