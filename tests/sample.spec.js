    import { test, expect } from '@playwright/test';


test.only('has title', async ({ page }) => {
    //running testing in mobile view port
    await page.setViewportSize({ width: 375, height: 667 })

      await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html');
        
     const title = await page.title();
     console.log(title);
     await expect(title).toBe('WebDriver | Contact Us');

      await page.getByPlaceholder('First Name').fill('John');
});