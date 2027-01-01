const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const models = [
  ['tiago', 'Tata Tiago EV', 'control box'],
  ['punch', 'Tata Punch EV', 'public charging'],
  ['mg-windsor', 'MG Windsor EV', 'i-SMART'],
];
for (const [slug, name, detail] of models) {
  const path = '/' + slug + '-ev-charger-repair';
  test(name + ' guide, schema and enquiry links', async ({page}) => {
    await page.route('**/*', r => {
      const url = new URL(r.request().url());
      if (url.origin !== 'http://127.0.0.1:3100') return r.abort();
      if (url.pathname === '/api/auth/me') return r.fulfill({status:401,json:{}});
      return r.continue();
    });
    await page.goto(path + '?utm_source=synthetic&email=private');
    await expect(page.locator('h1')).toHaveText(name + ' Charger Repair in Delhi NCR');
    await expect(page.locator('#symptoms')).toContainText(detail);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://evchargerrepair.in'+path);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','index,follow');
    const graph = JSON.parse(await page.locator('[data-vehicle-schema]').textContent())['@graph'];
    expect(graph[1].url).toBe('https://evchargerrepair.in'+path);
    await expect(page.locator('.rx-vehicle .rx-repair-cta').first()).toHaveAttribute('href','/repairs/new?utm_source=synthetic');
    await expect(page.locator('.rx-vehicle a[href*="wa.me"]').first()).not.toHaveAttribute('href',/synthetic|private/);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations.map(v=>v.id)).toEqual([]);
    for(const parent of ['/','/services']) {
      await page.goto(parent);
      await expect(page.locator('main a[href="'+path+'"]')).toBeVisible();
    }
  });
}
