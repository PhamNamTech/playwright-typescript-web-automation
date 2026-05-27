import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { ProductsPage } from '../pages/ProductsPage'
import { invalidPasswordUser, validUser } from '../test-data/users'

test('Login successfully with valid account', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await test.step('Open login page', async () => {
        await loginPage.goto()
    })

    await test.step('Login with valid account', async () => {
        await loginPage.login(validUser.username, validUser.password)
    })

    await test.step('Verify user is redirected to products page', async () => {
        await expect(page).toHaveURL(/inventory/)
        await expect(productsPage.getPageTitle()).toBeVisible()
    })
})

test('Login fail with invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await test.step('Open login page', async () => {
        await loginPage.goto()
    })

    await test.step('Login with invalid password', async () => {
        await loginPage.login(invalidPasswordUser.username, invalidPasswordUser.password)
    })

    await test.step('Verify login error message is displayed', async () => {
        await expect(loginPage.getErrorMsg()).toBeVisible()
        await expect(loginPage.getErrorMsg()).toHaveText(
            'Epic sadface: Username and password do not match any user in this service'
        )
    })
})
