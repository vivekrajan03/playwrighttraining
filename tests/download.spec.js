import {test,expect, chromium} from '@playwright/test'

test.only("file_download",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/download")
    console.log(await page.title());
    const [download]=await Promise.all([
        page.waitForEvent('download'),
        await page.locator('//a[text()="playwright note.txt"]').click()
    ])
  await page.waitForTimeout(3000)
    })