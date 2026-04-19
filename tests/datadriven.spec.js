import {test} from '@playwright/test';
import loginData from './login.json';
const validUser = loginData.find(user => user.username === 'Admin');
test.only("Data Driven Spec", async ({page}) => {   
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
await page.locator('input[placeholder="Username"]').fill(validUser.username);
await page.locator('input[placeholder="Password"]').fill(validUser.password);
await page.locator('button[type="submit"]').click();
await page.pause();
});

