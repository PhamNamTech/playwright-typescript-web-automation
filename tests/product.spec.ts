import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { ProductsPage } from '../pages/ProductsPage'
import { validUser } from '../test-data/users'

test('User can see product list after login',
    async ({ page }) => {
        const loginPage = new LoginPage(page)
        const productsPage = new ProductsPage(page)

        await test.step('Open login page', async () => {
            await loginPage.goto()
        })

        await test.step('Login with valid account', async () => {
            await loginPage.login(validUser.username, validUser.password)
        })

        await test.step('Verify product list is displayed', async () => {
            await expect(page).toHaveURL(/inventory/)
            await expect(productsPage.getPageTitle()).toHaveText("Products")
            await expect(productsPage.getProductsItems()).toHaveCount(6)
        })
    }
)
