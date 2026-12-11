import { test } from "@playwright/test";

test('LeafTap Login', async({page})=>{

    await page.goto('http://leaftaps.com/opentaps/')
    await page.getByText("username").fill('Demosalesmanager') // Enter username
    await page.getByLabel("password").fill('crmsfa') // Enter password
    await page.getByRole("button", {name:'Login', exact:true}).click() // click login button
    await page.getByRole('link', {name: 'CRM/SFA', exact:true}).click() // click CRM/SFA link
    console.log('logged in successfully');
    
})

test.fail('Checking Invalid URL', async({page})=>{
    await page.goto('http://leaftaps.com/opentapsssssss/')
    console.log('Invalid URL');
    
})

test.fixme('Checking the incomplete flow', async({page})=>{
 await page.goto('http://leaftaps.com/opentaps/')
    await page.getByText("username").fill('Demosalesmanager') // Enter username
    await page.getByLabel("password").fill('crmsfa') // Enter password
    console.log('Required fix');
    

})

test.skip('Checking the test skip', async({page})=>{
    await page.goto('http://leaftaps.com/opentaps/')
    await page.getByText("username").fill('Demosalesmanager') // Enter username
    await page.getByLabel("password").fill('crmsfa') // Enter password
    await page.getByRole("button", {name:'Login', exact:true}).click() // click login button
    console.log('test is skipped');
    
})