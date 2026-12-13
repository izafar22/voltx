const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const receipt = { id: 'rep_guest_test', repair_request_number: 'REP-SYNTHETIC', claim_token: 'a'.repeat(64), claim_expires_at: '2099-01-01T00:00:00Z' };
async function fill(page) {
  await page.getByLabel('Your name').fill('Synthetic Browser Customer');
  await page.getByLabel('Mobile number').fill('9876543210');
  await page.getByLabel('What is wrong with the charger?').fill('Synthetic charger does not power on');
  await page.getByRole('checkbox').check();
}
test.beforeEach(async ({ page }) => {
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== 'http://127.0.0.1:3100') return route.abort();
    if (url.pathname === '/api/auth/me') return route.fulfill({ status: 401, json: { detail: 'Signed out' } });
    return route.continue();
  });
});
for (const theme of ['light', 'dark']) test(`guest enquiry submits without login, accessible / ${theme}`, async ({ page }) => {
  const requests = [];
  await page.addInitScript((value) => localStorage.setItem('rushx-theme', value), theme);
  await page.route('**/api/guest-repairs', (route) => { requests.push(route.request().postDataJSON()); return route.fulfill({ json: receipt }); });
  await page.goto('/repairs/new');
  await expect(page.getByRole('form', { name: 'Guest repair enquiry' })).toBeVisible();
  await expect(page.getByLabel('Pickup / service city')).toHaveCount(0);
  await expect(page.getByLabel('Vehicle category')).toHaveCount(0);
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await fill(page);
  await page.getByRole('button', { name: 'Submit repair enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Repair enquiry received' })).toBeVisible();
  expect(requests).toHaveLength(1);
  expect(requests[0].contact_permission).toBe(true);
  expect(requests[0].city).toBeUndefined();
  expect(requests[0].vehicle).toBeUndefined();
  expect(requests[0].whatsapp_opt_in).toBeUndefined();
  const stored = await page.evaluate(() => sessionStorage.getItem('rushx.guest-enquiry-claim'));
  expect(stored).not.toContain('9876543210');
  expect(stored).not.toContain('Synthetic Browser Customer');
  await page.getByRole('button', { name: 'Sign in for updates' }).click();
  await expect(page).toHaveURL(/\/login$/);
  expect(await page.evaluate(() => sessionStorage.getItem('rushx.repair-destination'))).toBe('/repairs/new');
  await page.route('**/api/auth/me', (route) => route.fulfill({ json: { user_id: 'synthetic', role: 'customer', name: 'Synthetic' } }));
  let claim;
  await page.route('**/api/guest-repairs/claim', (route) => { claim = route.request().postDataJSON(); return route.fulfill({ status: 403, json: { detail: 'Verify the enquiry phone number in your account before linking' } }); });
  await page.goto('/repairs/new');
  await page.getByRole('button', { name: 'Link enquiry to my account' }).click();
  await expect(page.getByRole('alert')).toContainText('Verify the enquiry phone');
  expect(claim).toEqual({ id: receipt.id, token: receipt.claim_token });
  await expect(page.getByRole('link', { name: 'Verify or link your mobile number' })).toHaveAttribute('href', '/app/profile');
  await page.route('**/api/guest-repairs/claim', (route) => route.fulfill({ json: { id: receipt.id } }));
  await page.route('**/api/repairs/rep_guest_test', (route) => route.fulfill({ status: 404, json: { detail: 'Synthetic fixture' } }));
  await page.getByRole('button', { name: 'Link enquiry to my account' }).click();
  await expect(page).toHaveURL(/\/repairs\/rep_guest_test$/);
  expect(await page.evaluate(() => sessionStorage.getItem('rushx.guest-enquiry-claim'))).toBeNull();
});
test('ambiguous submission retries frozen payload without another enquiry', async ({ page }) => {
  const attempts = [];
  await page.route('**/api/guest-repairs', (route) => {
    attempts.push(route.request().postDataJSON());
    return attempts.length === 1 ? route.abort() : route.fulfill({ json: receipt });
  });
  await page.goto('/repairs/new');
  await fill(page);
  await page.getByRole('button', { name: 'Submit repair enquiry' }).click();
  await expect(page.getByRole('alert')).toContainText('Retry');
  await page.getByLabel('Your name').fill('Edited during retry');
  await page.getByRole('button', { name: 'Submit repair enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Repair enquiry received' })).toBeVisible();
  expect(attempts).toHaveLength(2);
  expect(attempts[1]).toEqual(attempts[0]);
});

test('unavailable session storage does not turn a saved enquiry into failure', async ({ page }) => {
  await page.addInitScript(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (this === sessionStorage) throw new Error('Synthetic storage restriction');
      return original.call(this, key, value);
    };
  });
  await page.route('**/api/guest-repairs', (route) => route.fulfill({ json: receipt }));
  await page.goto('/repairs/new');
  await fill(page);
  await page.getByRole('button', { name: 'Submit repair enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Repair enquiry received' })).toBeVisible();
  await expect(page.getByText('Reference:')).toContainText('REP-SYNTHETIC');
  await expect(page.getByRole('button', { name: 'Sign in for updates' })).toBeDisabled();
  await expect(page.getByText('Account linking could not be saved', { exact: false })).toBeVisible();
});
