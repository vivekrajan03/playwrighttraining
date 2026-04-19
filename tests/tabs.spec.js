import {test,expect, chromium} from '@playwright/test'
 
test("handling tabs",async()=>{
    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page1=await context.newPage()
    const page2=await context.newPage()
    await page1.setViewportSize({ width: 375, height: 667 })
    await page2.setViewportSize({ width: 375, height: 667 })

    await page1.goto("https://testautomationpractice.blogspot.com/")
    console.log(await page1.title());
    await page1.waitForTimeout(3000)
 
    await page2.goto("https://www.facebook.com/")
    console.log(await page2.title());
    await page2.waitForTimeout(3000)
})
 
test.only("multiple_tabs",async()=>{
    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page=await context.newPage()
 
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
 
    console.log(await page.title());
 
    await page.waitForTimeout(5000)
 
    const [newtab]=await Promise.all([
        context.waitForEvent('page'),
        await page.click('//a[text()="OrangeHRM, Inc"]')
    ])
 
    await newtab.waitForLoadState()
    console.log(await newtab.title());
     
})

test.only("multipleamazon_tabs1",async({page})=>{
await page.goto("https://www.amazon.in/ref=nav_logo")
    await page.waitForTimeout(3000);
console.log(await page.title());

await page.goto("https://www.facebook.com/")
    await page.waitForTimeout(3000);
console.log(await page.title());

await page.goBack()
    await page.waitForTimeout(3000);
console.log(await page.title());

await page.goForward()
    await page.waitForTimeout(3000);
console.log(await page.title());
})
//amzon new tab click and //verify title and then go back to previous page and verify titl
//table row count and column count

test("single file upload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.waitForTimeout(3000)

    await page.locator('//input[@id="singleFileInput"]').setInputFiles("C:/Users/HP/Downloads/img_one.webp")
    
    await page.click('//button[text()="Upload Single File"]')

    await page.pause()
})