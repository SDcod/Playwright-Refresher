import { test, expect } from "@playwright/test";

test("iframe scenario", async ({ page }) => {
    await page.goto("elements/iframe/iframe_page");
    const iframeLoc = page.frameLocator("iframe")
    await iframeLoc.locator('a', { hasText: 'Main call to action' }).click()
    await expect(iframeLoc.getByRole("heading", { name: "Album example" })).toBeVisible()
});