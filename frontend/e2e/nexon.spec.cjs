const {test,expect}=require('@playwright/test');
const AxeBuilder=require('@axe-core/playwright').default;
const route='/nexon-ev-charger-repair';
test.beforeEach(async({page})=>{
 await page.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!=='http://127.0.0.1:3100')return r.abort();
  if(u.pathname==='/api/auth/me')return r.fulfill({status:401,json:{detail:'Signed out'}});
  return r.continue();
 });
});
for(const theme of ['light','dark'])test(`Nexon content, accessible layout and metadata / ${theme}`,async({page})=>{
 await page.addInitScript(t=>localStorage.setItem('rushx-theme',t),theme);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(route);
 await expect(page).toHaveTitle('Tata Nexon EV Charger – Repair & Diagnosis | RushX');
 await expect(page.locator('h1')).toHaveText('Tata Nexon EV Charger Repair in Delhi NCR');
 await expect(page.locator('h1')).toHaveCount(1);
 await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://evchargerrepair.in'+route);
 await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','index,follow');
 await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content','Tata Nexon EV Charger – Repair & Diagnosis | RushX');
 await expect(page.locator('#nexon-problems + p + .rx-nexon-grid > div')).toHaveCount(8);
 const schema=await page.locator('[data-nexon-schema]').textContent();
 const graph=JSON.parse(schema)['@graph'];
 expect(graph.map(x=>x['@type'])).toEqual(['LocalBusiness','Service','BreadcrumbList']);
 expect(schema).not.toMatch(/aggregateRating|reviewRating|priceRange/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 const image=page.locator('[data-story-asset=nexon] img');await expect(image).toBeVisible();
 expect(await image.evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true);
 await page.locator('.rx-nexon summary').first().focus();
 await page.keyboard.press('Enter');await expect(page.locator('details').first()).toHaveAttribute('open','');
 expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations.map(x=>({id:x.id,nodes:x.nodes.map(n=>n.target)}))).toEqual([]);
 expect(errors).toEqual([]);
});
test('campaign identifiers survive internal request CTA without being sent to WhatsApp',async({page})=>{
 await page.goto(route+'?gclid=synthetic-click&gbraid=synthetic-braid&wbraid=synthetic-web&utm_source=google&utm_campaign=nexon&email=private');
 const cta=page.locator('.rx-nexon').getByRole('link',{name:'Request a Repair',exact:true}).first();
 await expect(cta).toHaveAttribute('href',/gclid=synthetic-click/);
 const whatsapp=page.locator('.rx-nexon').getByRole('link',{name:/Chat on WhatsApp/}).first();
 const target=new URL(await whatsapp.getAttribute('href'));
 expect(target.hostname).toBe('wa.me');expect(target.pathname).toBe('/918528077908');
 expect(target.searchParams.has('gclid')).toBe(false);
 await cta.click();await expect(page).toHaveURL(/\/repairs\/new\?.*gclid=synthetic-click/);
 expect(new URL(page.url()).searchParams.has('email')).toBe(false);
 await expect(page.getByRole('form',{name:'Guest repair enquiry'})).toBeVisible();
});
test('home and services link to Nexon and schema is removed when leaving',async({page})=>{
 for(const path of ['/','/services']){
  await page.goto(path);
  const discovery=path==='/'?page.locator('.rx-nexon-service-link'):page.getByRole('navigation',{name:'Service categories'}).getByRole('link',{name:'Nexon EV charger repair',exact:true});
  await expect(discovery).toBeVisible();await discovery.click();
  await expect(page.locator('#nexon-title')).toBeVisible();
 }
 await page.getByRole('navigation',{name:'Breadcrumb'}).getByRole('link',{name:'Services',exact:true}).click();
 await expect(page.locator('[data-nexon-schema]')).toHaveCount(0);
 await page.goto('/about');
 await page.getByRole('navigation',{name:'Footer navigation'}).getByRole('link',{name:'Nexon EV charger repair',exact:true}).click();
 await expect(page.locator('#nexon-title')).toBeVisible();
});

test('charging motion can pause, survives viewport pauses and respects reduced motion',async({page})=>{
 await page.goto(route);
 const visual=page.locator('.rx-nexon-charging-visual'),path=page.locator('.rx-nexon-charge-path');
 await visual.scrollIntoViewIfNeeded();await expect(visual).toHaveAttribute('data-flow-active','true');
 // Caption/control can remain in view after the photograph has left the viewport.
 await page.evaluate(()=>{const svg=document.querySelector('.rx-nexon-charging-overlay');window.scrollTo(0,window.scrollY+svg.getBoundingClientRect().bottom+2);});
 await expect(visual).toHaveAttribute('data-flow-active','false');
 await expect(page.getByRole('button',{name:'Pause charging animation',exact:true})).toBeVisible();
 await visual.scrollIntoViewIfNeeded();await expect(visual).toHaveAttribute('data-flow-active','true');
 const brand=visual.locator('[data-testid=logo] img');
 await expect(brand).toBeVisible();
 await expect(visual.getByText('RushX',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Pause charging animation',exact:true}).click();
 await expect(visual).toHaveAttribute('data-flow-active','false');
 expect(await path.evaluate(e=>getComputedStyle(e).animationPlayState)).toBe('paused');
 await page.locator('#nexon-faq').scrollIntoViewIfNeeded();await visual.scrollIntoViewIfNeeded();
 await expect(visual).toHaveAttribute('data-flow-active','false');
 await page.getByRole('button',{name:'Play charging animation',exact:true}).click();
 await expect(visual).toHaveAttribute('data-flow-active','true');
 await page.locator('#nexon-faq').scrollIntoViewIfNeeded();await expect(visual).toHaveAttribute('data-flow-active','false');
 await visual.scrollIntoViewIfNeeded();await expect(visual).toHaveAttribute('data-flow-active','true');
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));});
 await expect(visual).toHaveAttribute('data-flow-active','false');
 await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
 await expect(visual).toHaveAttribute('data-flow-active','true');
 await page.emulateMedia({reducedMotion:'reduce'});
 expect(await path.evaluate(e=>getComputedStyle(e).animationName)).toBe('none');
 await expect(page.getByRole('button',{name:'Pause charging animation',exact:true})).toBeHidden();
 expect(await page.locator('[data-story-asset=nexon] img').evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true);
});
