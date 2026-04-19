import {test,expect} from '@playwright/test'
test("radio buttons",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//input[@id='male']").check()
    await expect(page.locator("//input[@id='male']")).toBeChecked()
    await expect(page.locator("//input[@id='female']")).not.toBeChecked()
})

test("checkboxes",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//input[@id='monday']").check()
    await expect(page.locator("//input[@id='monday']")).toBeChecked()
await page.locator("//input[@id='monday']").uncheck()
})  

test("multiple checkboxes",async({page})=>{ 
    await page.goto("https://testautomationpractice.blogspot.com/")
let locate=['//input[@id="monday"]','//input[@id="tuesday"]','//input[@id="wednesday"]','//input[@id="thursday"]','//input[@id="friday"]','//input[@id="saturday"]','//input[@id="sunday"]']
for(let one of locate){
    await page.locator(one).check()
    await expect(page.locator(one)).toBeChecked()
}
})

 test('Select any one - select Yes', async ({ page }) => {
  await page.goto("https://letcode.in/radio/");

  const yesRadio = page.locator('//input[@type="radio" and @id="yes"]')
  const noRadio = page.locator('//input[@type="radio" and @id="no"]');
  await yesRadio.check();
  await expect(yesRadio).toBeChecked();
     await expect(noRadio).not.toBeChecked();
});
test('drop', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
await page.locator('//select[@id="country"]').selectOption('United Kingdom');
await page.pause()
}) 

test('dropdown', async ({ page }) => {  
await page.goto("https://testautomationpractice.blogspot.com/");
await page.locator('//select[@id="country"]').selectOption({value:"uk"})
await page.locator('//select[@id="country"]').selectOption({index: 2})
await page.pause()
})

test('dropdownList', async ({ page }) => {
await page.goto("https://testautomationpractice.blogspot.com/")
await page.locator('//select[@id="animals"]').selectOption(["Deer","Dog","Fox"])
await page.pause()
}) 

test('dialog', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/") 
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type());
        await dialog.accept();
    })
    await page.locator('//button[@id="alertBtn"]').click()
})

test('Confirmation dialog alert', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type());
        await dialog.dismiss();
    })
    await page.locator('//button[@id="confirmBtn"]').click()
    await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed Cancel!')
    await page.pause()

})

test('Prompt dialog alert', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type());
        await dialog.dismiss('Playwright');
    })
    await page.locator('//button[@id="promptBtn"]').click()
    await expect(page.locator('//p[@id="demo"]')).not.toHaveText('You have entered Playwright!')
    await page.pause()
})

//https://demo.automationtesting.in/Alerts.html

test('Alert with Textbox', async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Alerts.html")
            await page.locator('a[href="#OKTab"]').click()
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type());

        await dialog.accept();
    })
 await page.locator('//button[@class="btn btn-danger" ]').click()
await expect(page.locator('//p[@id="demo1"]')).toHaveText('You Pressed Ok')
})
