import { test, expect } from "@playwright/test";

test("single select", async ({ page }) => {
    await page.goto("elements/select/single_select");

    await page.locator("#id_choose_language").selectOption("1"); //select using 'value' attribute
    await page.getByRole("button", { name: 'Submit' }).click()
    await expect(page.locator("#result-text")).toContainText('Python')

    await page
        .locator("#id_choose_language")
        .selectOption({ label: "JavaScript" }); //select using option text
    await page.getByRole("button", { name: 'Submit' }).click()
    await expect(page.locator("#result-text")).toContainText('JavaScript')
});

test("multiple select standard dropdown", async ({ page }) => {
    await page.goto("https://demoqa.com/select-menu");

    await page.locator('[name="cars"]').selectOption(["volvo", "opel"])

});


test("multiple select non standard dropdown", async ({ page }) => {
    let optionToSelect = ["Affogato", "Americano","Coffee milk"]
    await page.goto("https://www.htmlelements.com/demos/dropdownlist/multiple-selection/");

    const iframeLoc = page.frameLocator('iframe[class="demo-frame"]')
    await iframeLoc.locator('.smart-content[smart-id="content"]').click()
    

    for(let listItem of optionToSelect){
        await iframeLoc.locator('.smart-element.smart-list-item',{hasText: listItem}).click()
    }
});
