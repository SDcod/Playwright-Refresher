import { test, expect } from "@playwright/test";


test("Static Web Tables", async ({ page }) => {
    //get the price of Learn Js book and assert that it's price is 300
    await page.goto("https://testautomationpractice.blogspot.com/")

    const tableContainer = page.locator('table[name="BookTable"]')
    const tableRows = tableContainer.locator('tr')
    const tableColumnValues = []

    // const tableRowForBook = tableContainer.locator('tr', { has: page.getByRole("cell", { name: "Learn JS" }) })
    const tableRowForBook = tableRows.filter({ has: page.locator('td'), hasText: 'Learn JS' })

    await expect(tableRowForBook).toBeVisible()
    await expect(tableRowForBook.locator('td').last()).toHaveText('300')

    for (let i = 1; i < await tableRows.count(); i++) {
        let bookName = await tableRows.nth(i).locator('td').nth(0).textContent()

        tableColumnValues.push(bookName)
    }

    expect(tableColumnValues).toHaveLength(6)
    console.log(tableColumnValues)

})