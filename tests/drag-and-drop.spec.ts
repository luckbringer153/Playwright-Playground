import { test, expect } from "@playwright/test";

test("Drag and Drop", async ({ page }) => {
  //* Arrange

  // Navigate to Drag and Drop practice page
  await page.goto(`https://the-internet.herokuapp.com/drag_and_drop`);

  // Wait for page to finish loading
  await page.waitForLoadState("domcontentloaded");

  // Set selector(s)
  const columnA = "#column-a";
  const columnB = "#column-b";

  //* Act

  // Drag the "A" block onto the "B" block
  await page.dragAndDrop(columnA, columnB, { timeout: 15 * 1000 });

  //* Assert

  // Assert the "A" block and the "B" block have switched places
  await expect(page.locator(`${columnA} header:has-text("B")`)).toBeVisible();
  await expect(page.locator(`${columnB} header:has-text("A")`)).toBeVisible();

  // Assert the "A" column locator hasn't moved from its position
  await expect(page.locator(`${columnA}:left-of(${columnB})`)).toBeVisible();

  // Assert the "B" block can also be dragged/dropped onto the "A" block
  await page.dragAndDrop(columnB, columnA, { timeout: 15 * 1000 });
  await expect(page.locator(`${columnA} header:has-text("A")`)).toBeVisible();
  await expect(page.locator(`${columnB} header:has-text("B")`)).toBeVisible();

  // Assert the "A" column locator still hasn't moved from its position
  await expect(page.locator(`${columnA}:left-of(${columnB})`)).toBeVisible();
});
