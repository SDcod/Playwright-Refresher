import test, { expect } from "@playwright/test";

test("mock API responses", async ({ page }) => {
    await page.route('https://jsonplaceholder.typicode.com/todos/1', async (route) => {
        await route.fulfill({
            // body: JSON.stringify({
            //     "userId": 10,
            //     "id": 5,
            //     "title": "custom message aut autem",
            //     "completed": false
            // })
            json: {
                userId: 10,
                id: 5,
                title: "custom message aut autem",
                completed: false
            }
        })
    })

    await page.goto('https://jsonplaceholder.typicode.com/')

    await page.getByRole('button', {
        name: "Run script"
    }).click()

    const resultBody = page.locator('#result', {
        has: page.locator('span', { hasText: "custom message aut autem" })
    })

    expect(resultBody).toBeVisible()
})