const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const models = [
  ['tiago', 'Tata Tiago EV', 'control box'],
  ['punch', 'Tata Punch EV', 'public charging'],
  ['mg-windsor', 'MG Windsor EV', 'i-SMART'],
];
test.beforeEach(async ({page}) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== 'http://127.0.0.1:3100') return route.abort();
    if (url.pathname === '/api/auth/me') return route.fulfill({status:401,json:{}});
    return route.continue();
  });
});

for (const [slug, name, detail] of models) {
  const path = '/' + slug + '-ev-charger-repair';
  for (const theme of ['light', 'dark']) {
    test(name + ' layout / ' + theme, async ({page}) => {
      await page.addInitScript(value => localStorage.setItem('rushx-theme', value), theme);
      await page.goto(path);
      const hero = page.locator('.rx-vehicle .rx-story-hero');
      await hero.locator('figure img').evaluate(img => img.decode());
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(theme === 'dark');
      const heading = await hero.locator('h1').boundingBox();
      const visual = await hero.locator('.rx-nexon-charging-visual').boundingBox();
      const question = await hero.locator('.rx-nexon-question').boundingBox();
      if (page.viewportSize().width <= 760) {
        expect(visual.y).toBeGreaterThanOrEqual(heading.y + heading.height);
        expect(question.y).toBeGreaterThanOrEqual(visual.y + visual.height);
      } else {
        expect(visual.x).toBeGreaterThanOrEqual(heading.x + heading.width);
      }
    });
  }
  test(name + ' guide, schema and enquiry links', async ({page}) => {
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
    const hero = page.locator('.rx-nexon-charging-visual');
    await hero.scrollIntoViewIfNeeded();
    await hero.locator('figure img').evaluate(img => img.decode());
    await expect(hero.locator('[data-testid="logo"]')).toBeVisible();
    const pulse = hero.locator('.rx-wire-core');
    const led = hero.locator('.rx-charge-led');
    for (const el of [led, pulse]) await expect(el).toHaveCSS('animation-play-state','running');
    await hero.getByRole('button',{name:'Pause charging animation'}).click();
    for (const el of [led, pulse]) await expect(el).toHaveCSS('animation-play-state','paused');
    await hero.getByRole('button',{name:'Play charging animation'}).click();
    await page.emulateMedia({ reducedMotion:'reduce' });
    for (const el of [led, pulse]) await expect(el).toHaveCSS('animation-name','none');
    await expect(hero.getByRole('button')).toBeHidden();
    for(const parent of ['/','/services']) {
      await page.goto(parent);
      await expect(page.locator('main a[href="'+path+'"]')).toBeVisible();
    }
  });
}
