import { test as base } from "@playwright/test";
import { FormPage } from "../pages/FormPage";

type Pages = {
    formPage: FormPage
}

export const test = base.extend<Pages>({
    formPage: async ({ page }, use) => {
        await use(new FormPage(page));
    }
})

export { expect } from '@playwright/test';