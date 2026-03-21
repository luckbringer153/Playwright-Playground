// @ts-check
import { test, expect } from "@playwright/test";

test("Automat About page", async ({ page }) => {
  ////////////////////////
  // Arrange
  ////////////////////////

  // Navigate to the Automat website
  await page.goto("https://www.runautomat.com/");

  ////////////////////////
  // Act
  ////////////////////////

  // Navigate to the About page
  await page.getByLabel("Main").getByRole("link", { name: "About" }).click();

  ////////////////////////
  // Assert
  ////////////////////////

  // Assert the page loads
  await expect(
    page.getByRole("heading", {
      name: "Building the Modern Enterprise Automation Platform",
    }),
  ).toBeVisible();

  // Assert the URL is correct
  await expect(page).toHaveURL("https://www.runautomat.com/about");

  // Assert the founders' previous employer is mentioned
  await expect(page.getByText("Google")).not.toHaveCount(0);

  // Assert the company's three core beliefs are visible
  await expect(page.getByText("Agency is for People")).toBeVisible();
  await expect(page.getByText("Build Great Stuff")).toBeVisible();
  await expect(page.getByText("Build it Today")).toBeVisible();
});
