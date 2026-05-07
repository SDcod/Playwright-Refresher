import { test, expect } from "@playwright/test";

test("drag and drop", async ({ page }) => {
    await page.goto("/elements/dragndrop/boxes");
    const droppableElement = page.locator("#rect-droppable")
    await page.locator('#rect-draggable').dragTo(droppableElement)
});


