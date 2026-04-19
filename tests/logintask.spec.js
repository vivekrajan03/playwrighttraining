import {test} from '@playwright/test';
import loginData from './json/login.json';
const validUser = loginData.find(user => user.username === 'standard_user');
test.only("Data Driven Spec", async ({page}) => {   
await page.goto('https://www.saucedemo.com/');
await page.locator('input[placeholder="Username"]').fill(validUser.username);
await page.locator('input[placeholder="Password"]').fill(validUser.password);
//await page.locator('button[type="submit"]').click();
await page.getByRole('button', { name: 'Login' }).click();
await page.pause();
});
