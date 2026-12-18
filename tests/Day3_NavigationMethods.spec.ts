import { from } from "node:stream/iter";
import { test, expect } from '@playwright/test';

/*
Navigation methods:
-------------------
1) page.goto()
2) page.goback()
3) page.goForward()
4) page.reload()
*/

// 1) page.goto(url)
// page.goto(url, options)
// page.goto(url,{})

test("Test 1", async ({ page }) => {

    let response = await page.goto('https://www.flipkart.com/', {
        timeout: 10_000,
        waitUntil: 'load'
    });

    console.log(response?.status());

});

// 2) page.goBack(), goForward() and reload()

test("Test 2", async ({ page }) => {

    // goto()
    let response = await page.goto('https://www.flipkart.com/', {
        timeout: 10_000,
        waitUntil: 'load'
    });
    console.log(response?.status());

    // goBack()
    await page.goto("https://www.amazon.com/", {waitUntil:'load'});
    
    await page.goBack({waitUntil:'load'});

    // goForward()
    await page.goForward({waitUntil:'load'});

    // reload()
    await page.reload();

});