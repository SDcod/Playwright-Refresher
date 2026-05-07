
import { test, expect } from "@playwright/test";

test("popup modals", async ({ page }) => {
    await page.goto("elements/popup/modal");
    await page.getByRole('button', {
        name: 'Launch Pop-Up'
    }).click()
    const modalContainer = page.locator('.modal-content')
    await expect(modalContainer.locator('#exampleModalLabel', { hasText: 'I am a Pop-Up' })).toBeVisible()
    await modalContainer.getByRole('checkbox', { name: 'select me or not' }).check()
    await modalContainer.locator('[type="submit"]').click()

    page.waitForLoadState("domcontentloaded")
    await expect(page.locator('#result-text')).toContainText('select me or not')

});