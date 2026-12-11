import test, { expect } from "@playwright/test";

test.use({storageState:'Data/sf-storage.json'})

test('Skip Login', async({page})=>{

    await page.goto('https://orgfarm-81720c4ff9-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome')
    await page.locator('//button[@title="App Launcher"]').click()
    console.log('Login with storage state');
    
})

test('Testing Slow Login', async({page})=>{
    test.slow()
    await page.goto('https://orgfarm-81720c4ff9-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome')
    console.log('Home page is slowly loaded');
    
})

test.fail('Fail the test', async({page})=>{
    
    await page.goto('https://orgfarm-81720c4ff9-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome')
    await expect(page).toHaveTitle('Incorrect Title')
    console.log('The test is fail');
    
})