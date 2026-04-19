import {test,expect} from '@playwright/test'
import Orange from './json/hr'
import data from './json/login.json'

test("login by using POM Method",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    const log=new Orange(page)

    await log.login(data.username,data.password)

    await page.pause()


})

//////  ://www.saucedemo.com/