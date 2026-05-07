import { Page, Locator, expect } from '@playwright/test'

export class FormPage {
    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly mobile: Locator;
    readonly radioGenders: Locator;
    readonly dob: Locator;
    readonly subjecSearch: Locator;
    readonly hobbiesCheckboxes: Locator;
    readonly pictureUpload: Locator;
    readonly currentAddress: Locator;
    readonly stateDropDown: Locator;
    readonly cityDropDown: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        this.page = page
        this.firstName = page.locator('input[name="first_name"]')
        this.lastName = page.locator('input[name="last_name"]')
        this.email = page.getByPlaceholder('name@example.com')
        this.radioGenders = page.locator('#div_id_gender')
        this.mobile = page.locator('#userNumber')
        this.dob = page.locator('#dateOfBirthInput')
        this.subjecSearch = page.locator('#subjectsAutocomplete');
        this.hobbiesCheckboxes = page.locator('#div_id_hobbies input');
        this.pictureUpload = page.locator('#uploadPicture[type="file"]');
        this.currentAddress = page.getByRole('textbox', { name: 'Current Address' });
        this.stateDropDown = page.locator('#div_id_state .custom-dropdown-control');
        this.cityDropDown = page.locator('#div_id_city .custom-dropdown-control');
        this.submitButton = page.getByRole('button', { name: 'Submit' });
    }

    async navigate() {
        await this.page.goto('forms/practice-form')
    }

    async enterName(firstName: string, lastName: string) {
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastName)
    }

    async enterEmail(email: string) {
        await this.email.fill(email)
    }

    async selectGender(gender: string) {
        await this.radioGenders.locator(`[value="${gender}"]`).check()
    }

    async enterMobile(mobileNumber: string) {
        await this.mobile.fill(mobileNumber)
    }

    async enterDob(dob: string) {
        await this.dob.fill(dob) //'02 Jan 2000'

    }

    async searchAndSelectSubjects(subjects: string[]) {
        for (const subject of subjects) {
            await this.subjecSearch.fill('')
            await this.subjecSearch.fill(subject);

            const option = this.page
                .locator('#subjectsSuggestions .suggestion-item')
                .filter({ hasText: new RegExp(`^${subject}$`, 'i') });

            await option.first().click();
        }
    }

    async checkAllHobbies() {
        let count = await this.hobbiesCheckboxes.count()
        for (let i = 0; i < count; i++) {
            await this.hobbiesCheckboxes.nth(i).check()
        }
    }

    async uploadPicture(pathToUpload: string) {
        await this.pictureUpload.setInputFiles(pathToUpload)
    }

    async selectStateAndCity(state: string, city: string) {
        await this.stateDropDown.click()
        await this.page.locator(`[data-value="${state}"]`).click()

        await expect(this.cityDropDown).toBeEnabled()
        await this.cityDropDown.click()
        await this.page.locator(`[data-value="${city}"]`).click()
    }

    async submitForm() {
        await this.submitButton.click()
    }
}