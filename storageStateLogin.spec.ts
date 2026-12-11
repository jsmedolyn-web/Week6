import { test, expect } from "@playwright/test";

test('Salesforce Login using StorageState', async({page})=>{

    await page.goto('https://login.salesforce.com/') //launch URL
    await page.getByPlaceholder("Enter your email address...").fill('sheebadhivagar@gmail.com') // locate email address field and fill
    await page.locator("//button[@type='button']").click()  // click on continue
    await page.locator("//input[@name='password']").fill('Jevin@2125') // locate password field and fill password
    await page.keyboard.press('Enter') //press enter
    await page.waitForTimeout(60000) // wait for timeout
    await page.context().storageState({path:'Data/sf-storage.json'}) // create and store the cookies in json file
    console.log('storage state is saved');
    
})