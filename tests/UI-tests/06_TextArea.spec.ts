import { test, expect } from "@playwright/test";

test("text area input", async ({ page }) => {
    await page.goto("elements/textarea/single");
    const textAreaLoc = page.getByRole("textbox")
    await textAreaLoc.fill('This is demo text\nThis is new line text')
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.locator('#result-text')).toBeVisible()
});


