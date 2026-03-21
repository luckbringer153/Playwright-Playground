import { test, expect } from "@playwright/test";

test("Variable Types", async ({ page }) => {
  //* Arrange

  // Constants
  const url: string = "https://the-internet.herokuapp.com/key_presses";
  const key1: string = "ArrowLeft";
  const key1Translated: string = "LEFT";
  const key2: string = "A";
  const key3: number = 500;

  // Navigate to URL
  await page.goto(url);

  //* Act

  // Click on the key press input field
  await page.locator("#target").click();

  // Press key1 while inside the key press input field
  await page.keyboard.press(key1);

  //* Assert

  // Assert text is visible: "You entered: [key1]"
  await expect(page.locator("#result")).toHaveText(
    `You entered: ${key1Translated.toUpperCase()}`,
  );

  // Assert key2 can be pressed and results in correct result text
  await page.keyboard.press(key2);
  await expect(page.locator("#result")).toHaveText(`You entered: ${key2}`);

  // Assert key3 can be typed and results in correct result text (for typing strings, it will always show the last-typed character)
  await page.locator("#target").fill("");
  await page.keyboard.type(key3.toString());
  await expect(page.locator("#result")).toHaveText(
    `You entered: ${key3.toString().slice(-1)}`,
  );

  // No cleanup necessary
});
