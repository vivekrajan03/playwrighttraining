# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tabs.spec.js >> multiple_tabs
- Location: tests\tabs.spec.js:18:6

# Error details

```
Error: browserType.launch: Executable doesn't exist at C:\Users\HP\AppData\Local\ms-playwright\chromium_headless_shell-1217\chrome-headless-shell-win64\chrome-headless-shell.exe
╔════════════════════════════════════════════════════════════╗
║ Looks like Playwright was just installed or updated.       ║
║ Please run the following command to download new browsers: ║
║                                                            ║
║     npx playwright install                                 ║
║                                                            ║
║ <3 Playwright Team                                         ║
╚════════════════════════════════════════════════════════════╝
```

# Test source

```ts
  1  | import {test,expect, chromium} from '@playwright/test'
  2  |  
  3  | test("handling tabs",async()=>{
  4  |     const browser=await chromium.launch()
  5  |     const context=await browser.newContext()
  6  |     const page1=await context.newPage()
  7  |     const page2=await context.newPage()
  8  |  
  9  |     await page1.goto("https://testautomationpractice.blogspot.com/")
  10 |     console.log(await page1.title());
  11 |     await page1.waitForTimeout(3000)
  12 |  
  13 |     await page2.goto("https://www.facebook.com/")
  14 |     console.log(await page2.title());
  15 |     await page2.waitForTimeout(3000)
  16 | })
  17 |  
  18 | test.only("multiple_tabs",async()=>{
> 19 |     const browser=await chromium.launch()
     |                                  ^ Error: browserType.launch: Executable doesn't exist at C:\Users\HP\AppData\Local\ms-playwright\chromium_headless_shell-1217\chrome-headless-shell-win64\chrome-headless-shell.exe
  20 |     const context=await browser.newContext()
  21 |     const page=await context.newPage()
  22 |  
  23 |     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
  24 |  
  25 |     console.log(await page.title());
  26 |  
  27 |     await page.waitForTimeout(5000)
  28 |  
  29 |     const [newtab]=await Promise.all([
  30 |         context.waitForEvent('page'),
  31 |         await page.click('//a[text()="OrangeHRM, Inc"]')
  32 |     ])
  33 |  
  34 |     await newtab.waitForLoadState()
  35 |     console.log(await newtab.title());
  36 |      
  37 | })
  38 | 
  39 | test.only("multipleamazon_tabs1",async({page})=>{
  40 | await page.goto("https://www.amazon.in/ref=nav_logo")
  41 |     await page.waitForTimeout(3000);
  42 | console.log(await page.title());
  43 | 
  44 | await page.goto("https://www.facebook.com/")
  45 |     await page.waitForTimeout(3000);
  46 | console.log(await page.title());
  47 | 
  48 | await page.goBack()
  49 |     await page.waitForTimeout(3000);
  50 | console.log(await page.title());
  51 | 
  52 | await page.goForward()
  53 |     await page.waitForTimeout(3000);
  54 | console.log(await page.title());
  55 | })
  56 | //amzon new tab click and //verify title and then go back to previous page and verify titl
  57 | //table row count and column count
  58 | 
  59 | test("single file upload",async({page})=>{
  60 |     await page.goto("https://testautomationpractice.blogspot.com/")
  61 | 
  62 |     await page.waitForTimeout(3000)
  63 | 
  64 |     await page.locator('//input[@id="singleFileInput"]').setInputFiles("C:/Users/HP/Downloads/img_one.webp")
  65 |     
  66 |     await page.click('//button[text()="Upload Single File"]')
  67 | 
  68 |     await page.pause()
  69 | })
```