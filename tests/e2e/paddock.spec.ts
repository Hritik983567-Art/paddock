import { test, expect } from '@playwright/test';

const ROUTES = ['/', '/standings', '/live', '/lab', '/predictor', '/news', '/gallery', '/account', '/drivers', '/teammates'];

test.describe('Paddock E2E Verification', () => {
  test('all core routes load without uncaught runtime errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    for (const route of ROUTES) {
      const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(res?.status(), `${route} HTTP status`).toBeLessThan(400);
      await page.waitForTimeout(400);
    }

    expect(errors, `Uncaught page errors: ${errors.join('; ')}`).toEqual([]);
  });

  test('Predictor MY PREDICTION save flow works with 22 confirmed 2027 drivers', async ({ page }) => {
    await page.goto('/predictor', { waitUntil: 'networkidle' });
    await page.getByRole('tab', { name: 'MY PREDICTION' }).click();

    await page.selectOption('#pick-p1', 'VER');
    await page.selectOption('#pick-p2', 'LEC');
    await page.selectOption('#pick-p3', 'NOR');

    const saveBtn = page.locator('form button[type="submit"]');
    await saveBtn.click();

    await expect(saveBtn).toContainText(/saved/i);
    await expect(page.getByText(/SAVED LOCALLY/i)).toBeVisible();
    await expect(page.getByText('P1 VER · P2 LEC · P3 NOR', { exact: true })).toBeVisible();
  });

  test('Teammates shows all 11 confirmed 2027 teams instead of an error', async ({ page }) => {
    await page.goto('/teammates', { waitUntil: 'networkidle' });
    const teamSelect = page.locator('select').nth(1);
    const optionCount = await teamSelect.locator('option').count();
    expect(optionCount).toBe(11);
    await expect(page.getByText(/Insufficient teammate driver records/i)).toHaveCount(0);
  });

  test('responsive layouts have no horizontal page overflow', async ({ page }) => {
    const viewports = [
      { width: 1440, height: 900 },
      { width: 1280, height: 720 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of ['/', '/standings', '/live', '/lab', '/predictor', '/teammates']) {
        await page.goto(route, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(300);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${route} overflow at ${vp.width}px`).toBeLessThanOrEqual(2);
      }
    }
  });
});
