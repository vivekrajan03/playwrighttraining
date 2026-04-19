//https://ui.vision/demo/webtest/frames/

//https://rahulshettyacademy.com/AutomationPractice/



import { test, expect } from '@playwright/test';    
 test('frames', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    const frame1 = page.frameLocator('#courses-iframe')
    await frame1.locator('li a[href="mentorship"]').click()
    await expect(frame1.locator('h1')).toHaveText('Mentorship')
        await page.pause()
})


/////////////////////////////
test("iframe",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

    const locat=await page.frames()
    console.log(await locat.length);

    for(let a of locat){
        console.log(a.url());
    }

//frame
//framelocator

    let frame1=await page.frame({name:"iframe-name"})
console.log(await frame1);
    await frame1.locator('(//a[text()="JOIN NOW"])[1]').click()
console.log(frame1.locator('(//a[text()="JOIN NOW"])[1]').click());

    await page.pause()
    
})

test.only("nested frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")

    const frame1=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})
console.log(frame1);
    await frame1.locator('//input[@name="mytext3"]').fill("playwright")
console.log(frame1.locator('//input[@name="mytext3"]').fill("playwright"));
    const child=await frame1.childFrames();
console.log(child.length);
    await child[0].locator('(//div[@class="AB7Lab Id5V1"])[2]').check()
console.log(child[0]);
    await page.pause()
})