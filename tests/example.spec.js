// tests/example.spec.js
import { test, expect } from '@playwright/test';

test('basic test', async ({ page }) => {
  // Navigate to the local HTML file.
  // The path is relative to the root of the project.
  await page.goto('file://' + process.cwd() + '/packages/sample-ui/index.html');

  // Take a screenshot and compare it to a snapshot.
  await expect(page).toHaveScreenshot();
});
