// packages/tests/e2e.spec.js
import { test, expect } from './fixtures';

test('Verifies counter increments correctly in storage after 3 clicks', async ({ page, extensionId, context }) => {
  await page.goto(`chrome-extension://${extensionId}/popup.html`);

  // Click the button three times
  await page.locator('#counter-button').click();
  await page.locator('#counter-button').click();
  await page.locator('#counter-button').click();

  // Get the service worker
  const serviceWorker = context.serviceWorkers()[0];

  // Get the count from storage
  const count = await serviceWorker.evaluate(async () => {
    const result = await chrome.storage.local.get('count');
    return result.count;
  });

  // Assert the count is 3
  expect(count).toBe(3);
});
