import test, { expect } from "@playwright/test";

test("multiple env configs", async ({ page }) => {

    if (process.env.ENV === 'qa') {
        expect(process.env.BASE_URL).toBe('https://www.qa-practice.com/')
    } else {
        expect(process.env.BASE_URL).toBe('https://staging.app.com')
    }

    console.log(process.env.BASE_URL)
})


//npx cross-env ENV=qa npx playwright test --ui
// npx cross-env ENV=staging npx playwright test--ui