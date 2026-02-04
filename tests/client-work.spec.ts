import { test, expect } from '@playwright/test';

// Test: EPAM - Navigate to Client Work via Services
// This test navigates to epam.com, selects 'Services' from the header,
// clicks the 'Explore Our Client Work' link, and verifies the 'Client Work' text is visible.

test('EPAM - Explore Our Client Work is visible', async ({ page }) => {
  // Navigate to EPAM home
  await page.goto('https://www.epam.com/', { waitUntil: 'networkidle' });

  // Close cookie/consent banner if present (common variants)
  const acceptButtons = page.locator('button:has-text("Accept"), button:has-text("I Accept"), button:has-text("Agree"), button:has-text("Yes")');
  if (await acceptButtons.count()) {
    await acceptButtons.first().click().catch(() => {});
  }

  // Click 'Services' in the header
  const servicesLink = page.getByRole('link', { name: /Services/i }).first();
  await servicesLink.click();
  await page.waitForLoadState('networkidle');

  // Click the 'Explore Our Client Work' link. Use several fallbacks in case the exact text differs.
  const exploreLink = page.getByRole('link', { name: /Explore Our Client Work/i }).first();
  if (await exploreLink.count()) {
    await exploreLink.click();
  } else {
    // fallback: look for links containing 'Client Work'
    const fallback = page.locator('a:has-text("Client Work"), a:has-text("Explore")').first();
    await fallback.click();
  }

  // Wait for the target page or section to load
  await page.waitForLoadState('networkidle');

  // Verify that 'Client Work' text is visible on the page
  const clientWorkLocator = page.locator('text=Client Work').first();
  await expect(clientWorkLocator).toBeVisible({ timeout: 10000 });
});
