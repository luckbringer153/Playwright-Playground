const { test, expect } = require("@playwright/test");

test("my first test", async ({ page }) => {
  await page.goto("https://www.google.com");
  console.log("hi there!");
});
