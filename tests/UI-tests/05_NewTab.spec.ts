import { test, expect } from "@playwright/test";

test("new tab", async ({ browser }) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("elements/new_tab/link");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole("link", { name: "New page will be opened on a new tab" })
            .click()
    ]);

    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL('elements/new_tab/new_page')
    await expect(newPage.locator('#result-text')).toContainText('I am a new page in a new tab')
});
