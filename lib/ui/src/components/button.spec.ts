import { test, expect } from "@playwright/test";

test("Button click works", async ({ page }) => {
  await page.goto(
    "http://localhost:6006/iframe.html?args=&id=components-button--default&viewMode=story",
  );
  const button = page.getByText("Button");
  await button.click();
  expect(button).toBeTruthy();
});
