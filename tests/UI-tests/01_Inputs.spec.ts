import {test,expect} from "@playwright/test"

test.describe("Input fields suite",()=>{
  test("Text Input Field - Valid", async({page})=>{
    await page.goto('elements/input/simple')

    await expect(page.getByLabel("Text string")).toBeVisible()
    let textInput = page.locator('[name="text_string"]')
    
    await textInput.fill('This_is_valid')
    await textInput.press('Enter')
    await expect(page.locator('#result-text')).toContainText('This_is_valid')
  })
  test("Text Input Field - Invalid", async({page})=>{
    await page.goto('elements/input/simple')

    await expect(page.getByLabel("Text string")).toBeVisible()
    let textInput = page.locator('[name="text_string"]')

    await textInput.fill('this a string with more than twenty five characters in it')
    await textInput.press('Enter')
    let errorMessage = page.locator('#error_1_id_text_string strong')
    await expect(errorMessage).toContainText('Please enter no more than 25 characters')
  })
})