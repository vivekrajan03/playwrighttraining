import {test} from '@playwright/test'

test.beforeAll(async ({ browser }) => {
    console.log("before all")
})

test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/")
    console.log("before each")
})
test("test1", async ({ page }) => {
    await page.locator('//input[@id="user-name"]').fill("standard_user")
    await page.locator('//input[@id="password"]').fill("secret_sauce")
    await page.locator('//input[@id="login-button"]').click()
})
test("test2", async ({ page }) => {
    await page.locator('//input[@id="user-name"]').fill("problem_user")
    await page.locator('//input[@id="password"]').fill("secret_sauce")
    await page.locator('//input[@id="login-button"]').click()
})
test("test3", async ({ page }) => {
    await page.locator('//input[@id="user-name"]').fill("performance_glitch_user")
    await page.locator('//input[@id="password"]').fill("secret_sauce")
    await page.locator('//input[@id="login-button"]').click()
})
test.afterEach("logout", async ({ page }) => {
    await page.locator('//button[@id="react-burger-menu-btn"]').click()
    await page.locator('//a[@id="logout_sidebar_link"]').click()    
    console.log("after each")
})
test.afterAll(async ({ browser }) => {
    console.log("after all")
})