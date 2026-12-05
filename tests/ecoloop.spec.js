const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('all primary navigation tabs open their matching views', async ({ page }) => {
  const tabs = await page.locator('[data-tab]').evaluateAll(nodes => nodes.map(n => n.dataset.tab));
  for (const tab of tabs) {
    await page.locator('[data-tab="' + tab + '"]').click();
    await expect(page.locator('#' + tab)).toHaveClass(/active/);
    await expect(page.locator('[data-tab="' + tab + '"]')).toHaveClass(/active/);
  }
});

test('deposit calculator updates and clamps negative quantities', async ({ page }) => {
  await page.locator('[data-tab="calculator"]').click();
  await page.locator('#smallCount').fill('4');
  await page.locator('#largeCount').fill('2');
  await expect(page.locator('#calcTotal')).toHaveText('€1.10');
  await page.locator('#smallCount').fill('-5');
  await expect(page.locator('#calcTotal')).toHaveText('€0.50');
});

test('ledger entry persists after reload and can be exported', async ({ page }) => {
  await page.locator('[data-tab="ledger"]').click();
  await page.locator('#entrySmall').fill('3');
  await page.locator('#entryLarge').fill('2');
  await page.locator('#entryRefund').fill('0.95');
  await page.locator('#entryNote').fill('Playwright test entry');
  await page.locator('#addEntry').click();
  await expect(page.locator('#ledgerCount')).toHaveText('5');
  await page.reload();
  await page.locator('[data-tab="ledger"]').click();
  await expect(page.locator('#ledgerRows')).toContainText('Playwright test entry');
  await expect(page.locator('#ledgerValue')).toHaveText('€0.95');
});

test('action mission requires evidence and records a completed activity', async ({ page }) => {
  await page.locator('[data-tab="action"]').click();
  await page.locator('#actionMission').selectOption('reuse');
  await page.locator('#actionEvidence').fill('Reused a container at home; test record.');
  await page.locator('#saveAction').click();
  await expect(page.locator('#actionRows')).toContainText('Reused a container at home');
  await expect(page.locator('#actionCount')).toHaveText('1');
});

test('business academy opens a lesson and workbook saves across reload', async ({ page }) => {
  await page.locator('[data-tab="business"]').click();
  await page.getByRole('button', { name: /Start lesson/ }).first().click();
  await expect(page.locator('#academyLesson')).toBeVisible();
  await expect(page.locator('#lessonTitle')).not.toBeEmpty();
  await page.locator('#closeLesson').click();
  await page.locator('#wbProblem').fill('Test: packaging waste at a local event');
  await page.locator('#wbSave').click();
  await page.reload();
  await page.locator('[data-tab="business"]').click();
  await expect(page.locator('#wbProblem')).toHaveValue('Test: packaging waste at a local event');
});

test('return map loads directory and exposes accessible filter state', async ({ page }) => {
  await page.goto('/return-map.html');
  await expect(page.locator('#count')).toContainText('listed machine locations', { timeout: 15_000 });
  await expect(page.locator('#coverageNote')).toContainText('selected listings');
  await expect(page.locator('#coverageNote')).toContainText('523 listings');
  await expect(page.getByRole('link', { name: /Browse all source listings/ })).toHaveAttribute('href', 'https://isitfull.ie/find/dublin/');
  await expect(page.getByRole('link', { name: /Check live machine status/ })).toHaveAttribute('href', 'https://isitfull.ie/');
  await expect(page.getByRole('link', { name: /Compare BinDay directory/ })).toHaveAttribute('href', 'https://www.binday.ie/machines');
  await expect(page.locator('#comparisonNote')).toContainText('not a live availability feed');
  await expect(page.locator('#comparisonNote')).toContainText('71 Dublin listings out of 250 nationally');
  await expect(page.locator('#comparisonNote')).toContainText('2026-12-05');
  await expect(page.locator('#comparisonNote')).toContainText('not been exhaustively matched');
  await expect(page.locator('#bulkEvidence')).toContainText('Eurospar Hartstown');
  await expect(page.locator('#bulkEvidence')).toContainText('D15 H6CF');
  await expect(page.locator('#bulkEvidence')).toContainText('Newcastle Service Station');
  await expect(page.locator('#bulkEvidence')).toContainText('Lidl Pottery Road');
  await expect(page.locator('#bulkEvidence')).toContainText('A96 H395');
  await expect(page.locator('#bulkEvidence')).toContainText('different published Eircodes');
  await expect(page.locator('#bulkEvidence')).toContainText('not verified');
  const bulkToggle = page.getByRole('button', { name: 'Hide bulk-feed shortlist' });
  await expect(bulkToggle).toHaveAttribute('aria-expanded', 'true');
  await bulkToggle.click();
  await expect(page.locator('#bulkEvidence')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Show bulk-feed shortlist' })).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Show bulk-feed shortlist' }).click();
  await expect(page.locator('#bulkEvidence')).toBeVisible();
  await expect(page.locator('#bulkEvidence')).toContainText('Secondary source');
  const mapDirections = page.locator('#bulkEvidence a', { hasText: 'Find shop in Maps' });
  await expect(mapDirections).toHaveCount(3);
  await expect(mapDirections.nth(0)).toHaveAttribute('href', /Eurospar%20Hartstown/);
  await expect(mapDirections.nth(1)).toHaveAttribute('href', /Kelly's%20Newcastle/);
  await expect(mapDirections.nth(1)).not.toHaveAttribute('href', /D22%20E7N6|D22%20RX75/);
  await expect(mapDirections.nth(2)).toHaveAttribute('href', /Lidl%20Pottery%20Road/);
  const outdoor = page.locator('[data-filter="outdoor"]');
  await outdoor.click();
  await expect(outdoor).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#list')).toContainText(/No locations have independently verified access details|listed machine locations/);
});

test('mobile layout stays within the viewport and navigation remains usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('body')).toBeVisible();

  const homepageWidth = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(homepageWidth.content).toBeLessThanOrEqual(homepageWidth.viewport);

  await page.locator('[data-tab="action"]').first().click();
  await expect(page.locator('#action')).toHaveClass(/active/);
  const actionWidth = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(actionWidth.content).toBeLessThanOrEqual(actionWidth.viewport);

  await page.goto('/return-map.html');
  await expect(page.locator('#map')).toBeVisible();
  const mapWidth = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(mapWidth.content).toBeLessThanOrEqual(mapWidth.viewport);
});

test('keyboard users can skip to content and operate the main navigation', async ({ page }) => {
  await page.goto('/');
  const skip = page.locator('.skip-link');
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#home')).toBeFocused();

  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  const businessTab = nav.locator('[data-tab="business"]');
  await businessTab.focus();
  await expect(businessTab).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#business')).toHaveClass(/active/);
  await expect(businessTab).toHaveClass(/active/);
});

test('workbook explains when browser storage is unavailable', async ({ page }) => {
  await page.locator('[data-tab="business"]').click();
  await page.locator('#wbProblem').fill('Storage failure test');
  await page.evaluate(() => {
    Storage.prototype.setItem = function () {
      throw new DOMException('Storage is disabled for this test', 'QuotaExceededError');
    };
  });
  await page.locator('#wbSave').click();
  await expect(page.locator('#wbStatus')).toContainText('Could not save');
});

test('return-point directory has unique IDs and safe, consistent location records', async ({ page }) => {
  const response = await page.request.get('/data/return-points.json');
  expect(response.ok()).toBeTruthy();
  const directory = await response.json();
  expect(Array.isArray(directory.records)).toBeTruthy();
  expect(directory.records.length).toBeGreaterThanOrEqual(133);
  expect(directory.records.some(record => record.name === 'Aldi Adamstown' && record.eircode === 'K78 T9F4')).toBeTruthy();
  expect(directory.records.some(record => record.name === 'Circle K Round Tower' && record.eircode === 'D22 P9T8')).toBeTruthy();
  expect(directory.retrieved).toBe('2026-12-05');
  expect(directory.sourceSnapshotCount).toBeGreaterThan(directory.records.length);
  expect(directory.sourceSnapshotDate).toMatch(/^2026-12-05$/);

  const ids = directory.records.map(record => record.id);
  expect(new Set(ids).size).toBe(ids.length);

  for (const record of directory.records) {
    expect(record.id).toBeTruthy();
    expect(record.name).toBeTruthy();
    expect(record.area).toBeTruthy();
    expect(record.source).toMatch(/^https:\/\//);
    expect(typeof record.outdoor).toBe('boolean');
    expect(typeof record.open24h).toBe('boolean');
    expect(['verified', 'unverified']).toContain(record.access);

    const hasLat = record.latitude !== null && record.latitude !== undefined;
    const hasLon = record.longitude !== null && record.longitude !== undefined;
    expect(hasLat).toBe(hasLon);
    if (hasLat && hasLon) {
      expect(Number.isFinite(record.latitude)).toBeTruthy();
      expect(Number.isFinite(record.longitude)).toBeTruthy();
      expect(record.latitude).toBeGreaterThanOrEqual(-90);
      expect(record.latitude).toBeLessThanOrEqual(90);
      expect(record.longitude).toBeGreaterThanOrEqual(-180);
      expect(record.longitude).toBeLessThanOrEqual(180);
    }
  }
});
