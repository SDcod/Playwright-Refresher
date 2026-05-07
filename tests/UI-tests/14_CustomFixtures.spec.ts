import { test, expect } from "../../fixtures/pages.fixtures"
// import { FormPage } from "../../pages/FormPage";

test.describe("form tests", () => {

    // let formPage: FormPage

    // test.beforeEach(async ({ page }) => {
    //     formPage = new FormPage(page)
    // })

    test("Form TC01 : fill entire form", async ({ page, formPage }) => {

        await formPage.navigate()
        await formPage.enterName("John", "Doe")
        await formPage.enterEmail("johntester@gmail.com")
        await formPage.enterMobile("1234567890")
        await formPage.selectGender("Male")
        await formPage.enterDob("02 Jan 2000")
        await formPage.searchAndSelectSubjects(["Maths", "English", "Civics"])
        await formPage.checkAllHobbies()
        await formPage.uploadPicture("./testData/Lamborgini_1.jpg")
        await formPage.selectStateAndCity("NCR", "Delhi")
        await formPage.submitForm()

        await expect(page.locator('#resultsModalLabel')).toBeVisible()
    })

})