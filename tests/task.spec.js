import {test,expect, chromium} from '@playwright/test'


// test.only("multipleamazon_tabs",async()=>{
//     const browser=await chromium.launch()
//     const context=await browser.newContext()
//     const page=await context.newPage()
 
//     await page.goto("https://www.amazon.in/ref=nav_logo")
 
//     console.log(await page.title());
 
//     await page.waitForTimeout(3000)
 
//     const [newtab]=await Promise.all([
//         context.waitForEvent('page'),
//         await page.click('//img[@src="https://images-eu.ssl-images-amazon.com/images/G/31/INSLGW/af_unrec_h1._CB786855017_.jpg"]')
//     ])
//     await newtab.waitForLoadState()
//     console.log(await newtab.title());
// })

test.only("multipleamazon_tabs",async()=>{
    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page=await context.newPage()
 
    await page.goto("https://www.amazon.in/ref=nav_logo")
    console.log(await page.title());

    await page.locator('//img[@alt="Refrigerators"]').click()
    await page.waitForTimeout(3000)
 
    const [newtab]=await Promise.all([
        context.waitForEvent('page'),
        await page.click('//span[contains(text(),"Haier 165L 1 Star Direct Cool Single Door Refrigerator")]')
    ])
    await newtab.waitForLoadState()
    console.log(await newtab.title());
})


///https://the-internet.herokuapp.com/download