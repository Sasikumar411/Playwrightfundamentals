import { from } from "node:stream/iter";
import {test, expect, Browser} from '@playwright/test';

test("Browser information methods", async ({browser})=>{

    // 1) browser.browserType()
    const browserType = browser.browserType();
    const browserName:string = browserType.name();

    console.log(browserName);

    // 2) browser.version()
    const browserVersion:string = browser.version();
    console.log(browserVersion);

    // 3) browser.isConnected()
    const checkBroswerConnection:boolean = browser.isConnected();
    console.log(checkBroswerConnection);

    // 4) browser.contexts()
    const contextBroswer = browser.contexts();

    // 5) browser.newContext()
    browser.newContext();



});