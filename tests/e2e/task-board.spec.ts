import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Keep the momentum." }),
  ).toBeVisible();
});

test("completes the task lifecycle and persists after reload", async ({
  page,
}) => {
  const input = page.getByLabel("What needs doing?");

  await input.fill("Ship the release notes");
  await page.getByRole("button", { name: "Add task" }).click();
  await expect(
    page.getByRole("heading", { name: "Ship the release notes" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Edit" }).click();
  await page.getByLabel("Edit task title").fill("Ship the final release notes");
  await page.getByRole("button", { name: "Save" }).click();

  await page.getByRole("button", { name: "Complete" }).click();
  await page.getByRole("button", { name: "Done" }).click();
  await expect(page.getByRole("button", { name: "Reactivate" })).toBeVisible();

  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Ship the final release notes" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Reactivate" })).toBeVisible();

  await page
    .getByRole("button", { name: "Delete Ship the final release notes" })
    .click();
  await expect(
    page.getByText("Deleted “Ship the final release notes”"),
  ).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(
    page.getByRole("heading", { name: "Ship the final release notes" }),
  ).toBeVisible();
});

test("switches and persists view and theme preferences", async ({ page }) => {
  await page.getByLabel("What needs doing?").fill("Keep the board populated");
  await page.getByRole("button", { name: "Add task" }).click();
  await page.getByRole("button", { name: "kanban" }).click();
  await expect(page.getByRole("heading", { name: "To Do" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Done", exact: true }),
  ).toBeVisible();

  await page.getByRole("button", { name: /Theme: System/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await page.reload();
  await expect(page.getByRole("button", { name: "kanban" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("recovers from corrupt browser storage", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem("playful-tasks:data:v1", "not-json");
  });
  await page.reload();

  await expect(
    page.getByText(/Browser storage could not be read/),
  ).toBeVisible();
  await expect(page.getByText("Your board is wide open.")).toBeVisible();
});

test("has no serious automated accessibility violations", async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze();
  const seriousViolations = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact ?? ""),
  );

  expect(seriousViolations).toEqual([]);
});

test("supports keyboard creation and visible focus", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Playful Tasks home" }),
  ).toBeFocused();

  const input = page.getByLabel("What needs doing?");
  await input.focus();
  await page.keyboard.type("Keyboard task");
  await page.keyboard.press("Enter");

  await expect(
    page.getByRole("heading", { name: "Keyboard task" }),
  ).toBeVisible();
});

test("does not overflow a 320px viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.reload();

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));

  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
});
