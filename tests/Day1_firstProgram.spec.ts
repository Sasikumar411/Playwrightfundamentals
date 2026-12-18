/*
Browser: it's actual browser instance launched by your playwright

//binary
//real browser

*/

import { from } from "node:stream/iter";
import { test, expect, chromium } from "@playwright/test";

test('Launching Chromium Binary', async ({page}) => {
    console.log("This is first program");

    let browser = await chromium.launch({
        headless: false
    });
    /*
    browser context = create separate browser session
    each browser context will have separate:
    1) cookies
    2) local storage
    3) cache and session related state
    */

    let context1 = await browser.newContext();
    let context2 = await browser.newContext();

    /*
    page : individual browser tab within the browser context

    A browser context can contains multiple tabs
    */

    let page1 = context1.newPage();
    let page2 = context2.newPage();

    (await page1).goto('https://www.flipkart.com/');
    (await page2).goto('https://www.amazon.com');

});

test("launching browser", async ({page}) => {
    await page.goto('https://www.flipkart.com');
    await page.context().storageState({
        path: 'auth.json'
    })
    let broswerContext = page.context();
    let cookies = broswerContext.cookies();
})