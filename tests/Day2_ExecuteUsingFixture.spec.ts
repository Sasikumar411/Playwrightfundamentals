import { from } from "node:stream/iter";
import {test, expect} from '@playwright/test';

test("Running in different binaries and browsers", async ({page})=> {    // Browser => browser context => page

    await page.goto('https://www.amazon.com/');

});
