import {test,expect} from "@playwright/test";

test("single checkbox",async ({page})=>{
    await page.goto('elements/checkbox/single_checkbox')
    await page.getByRole('checkbox',{name:'Select me or not'}).check()
    await page.getByRole('button',{name:'Submit'}).click()
    await expect(page.locator('#result-text')).toContainText('select me or not')
})

test("multiple checkboxes",async ({page})=>{
    let checkedBoxes = ["One","Three"]
    await page.goto('elements/checkbox/mult_checkbox')

    //To check all the boxes using for loop
    // let allCheckboxes = page.locator('[type="checkbox"]')
    // for(let i=0; i<await allCheckboxes.count();i++){
    //     await allCheckboxes.nth(i).check()
    // } 

    //Check only based on test data
    for(let label of checkedBoxes){
       await page.getByLabel(label).check()
    }
    await page.getByRole('button',{name:'Submit'}).click()
    await expect(page.locator('#result-text')).toContainText('one, three')
})

