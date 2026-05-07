import { test, expect } from "@playwright/test";

test("Dialog : Alert", async ({ page }) => {
    await page.goto("elements/alert/alert");

    page.on("dialog", async (d) => {
        expect(d.message()).toEqual('I am an alert!')
        await d.accept()
    })

    await page.getByRole('link', { name: 'Click' }).click();
});

test("Dialog : Confirm - Accept", async ({ page }) => {
    await page.goto("elements/alert/confirm");

    page.on("dialog", async (d) => {
        expect(d.message()).toEqual('Select Ok or Cancel')
        await d.accept()
    })

    await page.getByRole('link', { name: 'Click' }).click();
    await expect(page.locator("#result-text")).toContainText('Ok')
});

test("Dialog : Confirm - Cancel", async ({ page }) => {
    await page.goto("elements/alert/confirm");

    page.on("dialog", async (d) => {
        expect(d.message()).toEqual('Select Ok or Cancel')
        await d.dismiss()
    })

    await page.getByRole('link', { name: 'Click' }).click();
    await expect(page.locator("#result-text")).toContainText('Cancel')
});

test("Dialog : Prompt - type and accept", async ({ page }) => {
    await page.goto("elements/alert/prompt#");

    page.on("dialog", async (d) => {
        expect(d.message()).toEqual('Please enter some text')
        await d.accept('demo prompt text')
    })

    await page.getByRole('link', { name: 'Click' }).click();
    await expect(page.locator("#result-text")).toContainText('demo prompt text')
});

test("Dialog : Prompt - cancel", async ({ page }) => {
    await page.goto("elements/alert/prompt#");

    page.on("dialog", async (d) => {
        expect(d.message()).toEqual('Please enter some text')
        await d.dismiss()
    })

    await page.getByRole('link', { name: 'Click' }).click();
    await expect(page.locator("#result-text")).toContainText('You canceled the prompt')
});
