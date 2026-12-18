import { from } from "node:stream/iter";
import {test, expect} from '@playwright/test';

test("Information methods test", async ({page})=> {

    let response = await page.goto('https://www.flipkart.com/');
    console.log(response?.status());

    // page information methods -> you are getting or extracting information from browser

    // 1) page.title()
    let pageTitle:string = await page.title();
    console.log("Title of the page is: ", pageTitle);

    expect(pageTitle).toContain('Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!');

    // 2) page.url()
    let pageUrl:string = page.url();
    console.log(pageUrl);

    expect(pageUrl).toBe('https://www.flipkart.com/');

    // 3) page.content()
    //let pageContent = await page.content();
    //console.log(pageContent);

    // 4) page.viewPortSize()
    let pageSize = page.viewportSize();
    console.log(pageSize);

    // 5) page.isClosed()
    console.log(page.isClosed());

    await page.close();

    console.log(page.isClosed());

    // browser information
});