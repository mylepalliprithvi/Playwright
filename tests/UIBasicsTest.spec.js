const {test,expect} = require('@playwright/test');

test("First playwright test",async function({browser}){
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://www.playwright.dev");
await page.getByRole('link',{name: 'Get started'}).click()
const pageTitle = await page.title()
expect(pageTitle).toBe('Installation | Playwright')
await expect(page.getByRole('heading',{name : 'Installation'})).toBeVisible()
});

test('Registration',async function({browser}){
const context = await browser.newContext();
const page = await context.newPage()
await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
await page.locator('.btn1').click();
const firstName = await page.locator('#firstName');
await firstName.fill('playwrighton')
const lastName = await page.locator('#lastName');
await lastName.fill('test');
const emailAddr = page.locator('#userEmail');
const email = "automationtestone@usertest.com";
const password = "P@ssw0rd";
await emailAddr.fill(email);
const pwd = page.locator('#userPassword');
await pwd.fill(password);
await page.locator('#confirmPassword').fill(password);
await page.locator('#userMobile').fill("1234567890");
await page.locator("[type='checkbox']").check()
await page.locator("[value='Register']").click();
await page.getByRole('button',{name:'Login'}).click();
await expect(page.url()).toBe('https://rahulshettyacademy.com/client/#/auth/login');
await emailAddr.fill(email);
await pwd.fill(password);
await page.locator('#login').click();
//await expect(page.url()).toBe('https://practicetestautomation.com/logged-in-successfully/')
//await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')
});

test('Pick item',async function({browser}){
const context = await browser.newContext();
const page = await context.newPage()
const emailAddr = await page.locator('#userEmail');
await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
const email = "automationtestone@usertest.com";
const password = "P@ssw0rd";
await emailAddr.fill(email);
const pwd = page.locator('#userPassword');
await pwd.fill(password);
await page.locator('#login').click();
const itemOne = await page.locator(".card-body b").first().textContent();
console.log(itemOne);
const itemsList = await page.locator(".card-body b").allTextContents();
console.log(itemsList);
itemsList.forEach(item =>{
    console.log(item);
});

});