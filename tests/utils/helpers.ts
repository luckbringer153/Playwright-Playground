import { chromium } from "@playwright/test";

interface LoginOptions {
  email?: string;
  password?: string;
  slowMo?: number;
}

async function logInPortal1(options: LoginOptions = {}) {
  // Set variable(s)
  const email = options.email || process.env.USERNAME1!;
  const password = options.password || process.env.PASSWORD1!;

  // Launch browser context
  const browser = await chromium.launch({ slowMo: options.slowMo });
  const context = await browser.newContext();

  // Launch page on this context
  const page = await context.newPage();

  // Navigate to URL
  await page.goto(process.env.DEFAULT_URL1!);

  // For username, fill with correct value
  await page.locator(`#username`).fill(email);

  // For password, fill with correct value
  await page.locator(`#password`).fill(password);

  // Click 'Sign in'
  await page.getByRole("button", { name: "Sign In" }).click();

  return { page, context, browser };
}

async function logInPortal2(options: LoginOptions = {}) {
  // Set variable(s)
  const email = options.email || process.env.USERNAME2!;
  const password = options.password || process.env.PASSWORD2!;

  // Launch browser context
  const browser = await chromium.launch({ slowMo: options.slowMo });
  const context = await browser.newContext();

  // Launch page on this context
  const page = await context.newPage();

  // Navigate to URL
  await page.goto(process.env.DEFAULT_URL2!);

  // For username, fill with correct value
  await page.locator(`#username`).fill(email);

  // For password, fill with correct value
  await page.locator(`#password`).fill(password);

  // Click 'Sign in'
  await page.getByRole("button", { name: "Sign In" }).click();

  return { page, context, browser };
}

async function solveCaptcha(page?: object) {
  // If it's always a math equation, we could the numbers and operators and use those in Math
}

export { logInPortal1, logInPortal2, solveCaptcha };
