import { test, expect } from "@playwright/test";
import { logInPortal1, logInPortal2, solveCaptcha } from "./utils/helpers";

interface DisputesRow {
  order: string;
  type: string;
  reference?: string;
}

test("FDE E-Comm Disputes", async () => {
  // Constants
  const email: string = process.env.USERNAME1!;
  const password: string = process.env.PASSWORD1!;

  // Sign in to App #1
  const { page } = await logInPortal1({ email, password });

  // Navigate to Disputes tab

  // Wait for page and table to finish loading
  await expect(page.getByRole("row")).not.toHaveCount(0);

  // Grab the number of Disputes in the table
  let rowCnt = await page.getByRole("row").count();

  // Grab all applicable rows and their data
  const tableData: DisputesRow[] = [];
  for (let i = 1; i < rowCnt; i++) {
    // Set selector(s)
    const cells = page.getByRole("row").nth(i).locator("td");

    // If this row has status "submitted", skip to next row
    if (
      (await cells.nth(5).innerText()) === "submitted" ||
      (await cells.nth(5).innerText()) === "resolved"
    ) {
      continue;
    }

    // Grab data from this row as-is
    tableData.push({
      order: await cells.nth(1).innerText(),
      type: await cells.nth(2).innerText(),
    });
  }

  // In a new tab, sign in to App #2
  const { page: page2 } = await logInPortal2();

  // For each row in App #1, file the dispute in App #2
  for (let i = 0; i < rowCnt; i++) {
    // Click 'Lookup Order'
    // For order number, fill with the grabbed order number
    // Click 'Lookup Order'
    // Wait for searched-for order to appear
    // Click 'File a Dispute'

    // Solve the captcha
    await solveCaptcha(page);

    // Click 'Verify'
    // Ensure "File Dispute for Order [order number]" section appears before proceeding
    // For dispute type, select the grabbed dispute type (it may not match exactly, so have a list of similies ??)
    // For description, fill with any text
    // For urgency, select "High"
    // Click 'Submit Dispute'
    // Wait for success message
    // Grab the generated reference number
    // Click 'Lookup Another Order' to get ready for the next row
  }

  // Bring App #1 to front
  await page.bringToFront();

  // For each row in App #1, resolve the dispute by adding the reference number from App #2
  for (let i = 0; i < rowCnt; i++) {
    // For this row, click 'View Details'
    // For resolution reference number, fill with grabbed reference number
    // Click 'Mark as Resolved'
    // Ensure status of this row changes to "resolved"
  }

  // No cleanup necessary
});
