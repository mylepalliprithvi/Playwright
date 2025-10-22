const {test,expect} = require("@playwright/test");

test.only("Browser",async function({browser}){
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/");
await page.locator("#userEmail").fill("automationtestone@usertest.com");
await page.locator("#userPassword").fill("P@ssw0rd");
await page.locator('#login').click();
await page.waitForLoadState("networkidle");
const titles = await page.locator(".card-body b").allTextContents();
console.log(titles);
});

