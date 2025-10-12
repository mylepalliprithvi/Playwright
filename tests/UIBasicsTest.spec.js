const {test} = require('@playwright/test');



test("First playwright test",async function({browser}){
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://www.google.com");

});