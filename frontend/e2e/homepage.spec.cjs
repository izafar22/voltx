const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

test.beforeEach(async ({ page }) => {
  await page.route("**/*", (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== "http://127.0.0.1:3100") return route.abort();
    if (url.pathname === "/api/auth/me")
      return route.fulfill({ status: 401, json: { detail: "Sign in" } });
    if (request.method() !== "GET") return route.abort();
    return route.continue();
  });
});

const button = (page, name) => page.getByRole("button", { name, exact: true });
const startLabel = /^(See a repair in 3D|3D demo)$/;

async function checkIntro(page) {
  const copy = page.locator(".rx-home-hero .rx-intro-copy");
  await expect(page).toHaveTitle(
    "Transparent EV charger repair in Delhi NCR | RushX",
  );
  await expect(copy.locator("h1")).toHaveText(
    /Repair when possible\.\s*Replace when necessary\./,
  );
  await expect(copy.locator(".rx-lead")).toContainText("New Delhi");
  await expect(
    copy.getByRole("link", { name: "Book a Repair" }),
  ).toHaveAttribute("href", "/repairs/new");
  await expect(copy.locator('a[href="/services"]')).toBeVisible();
}

async function checkLayout(page) {
  await expect(
    page.locator('.rx-home-hero a[href="/repairs/new"]:visible').first(),
  ).toBeVisible();
  await expect(page.locator(".rx-contact .call-now")).toBeVisible();
  await expect(page.getByTestId("whatsapp-chat-link")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
}

test("Home preserves service categories, illustrations and guest booking", async ({
  page,
}) => {
  await page.goto("/");
  await checkIntro(page);
  const services = page.locator(".rx-story-services");
  await expect(
    services.locator('.rx-story-preview[href^="/services#"]'),
  ).toHaveCount(4);
  const names = {
    ac: /AC chargers/,
    dc: /DC fast chargers/,
    pcb: /PCB & control boards/,
    power: /Power modules/,
  };
  for (const [id, name] of Object.entries(names)) {
    const card = services.locator(`a.rx-story-preview[href="/services#${id}"]`);
    await expect(card).toHaveAccessibleName(name);
    const image = card.locator("img.rx-technical-image");
    await expect(image).toBeVisible();
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img) => img.decode());
  }
  await expect(services.locator(".rx-nexon-service-link")).toHaveAttribute(
    "href",
    "/nexon-ev-charger-repair",
  );
  const booking = services.getByRole("link", { name: /Describe the fault/i });
  await expect(booking).toHaveAttribute("href", "/repairs/new");
  await booking.click();
  await expect(
    page.getByRole("form", { name: "Guest repair enquiry" }),
  ).toBeVisible();
});

test("Home opens the charger and steps through an accessible demo without submitting", async ({
  page,
}, info) => {
  test.setTimeout(60000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (request) => {
    if (request.method() !== "GET") errors.push(request.method() + " request");
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => localStorage.setItem("rushx-theme", "dark"));
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  const glass = page.locator(".rx-home-hero .rx-glass-stage");
  const poster = glass.locator("img.rx-charger-poster");
  await expect(poster).toBeVisible();
  await poster.evaluate((img) => img.decode());
  await checkLayout(page);
  const canvas = glass.locator("canvas.rx-charger-canvas");
  const zoomAllowed = await canvas.evaluate((element) =>
    element.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "+",
        ctrlKey: true,
        bubbles: true,
        cancelable: true,
      }),
    ),
  );
  expect(zoomAllowed).toBe(true);
  await button(page, "Open case").press("Enter");
  await expect(poster).toHaveCount(0, { timeout: 15000 });
  await expect(canvas).toBeVisible();
  await button(page, "Close case").click();
  await expect(button(page, "Open case")).toBeVisible();
  const start = button(page, startLabel);
  await start.press("Enter");
  await expect(button(page, "Back")).toBeVisible();
  const stages = page
    .locator('[aria-label="Repair stages"]')
    .getByRole("button");
  await expect(stages).toHaveCount(5);
  await expect(stages.first()).toHaveAttribute("aria-current", "step");
  const labels = [/assess/i, /diagnos/i, /approv/i, /repair/i, /test/i];
  for (const [i, stage] of (await stages.all()).entries()) {
    await expect(stage).toHaveAccessibleName(labels[i]);
    await stage.click();
    await expect(stage).toHaveAttribute("aria-current", "step");
    await expect(
      page.locator('[aria-label="Repair stages"] [aria-current="step"]'),
    ).toHaveCount(1);
    if (i === 1) {
      await button(page, "Inspect relay").press("Enter");
      await expect(button(page, "Close relay details")).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(canvas).toBeFocused();
      await expect(button(page, "Back")).toBeVisible();
    }
    await checkLayout(page);
  }
  await page.screenshot({
    path: info.outputPath("homepage-demo.png"),
    fullPage: true,
  });
  const audit = await new AxeBuilder({ page })
    .include(".rx-home-hero")
    .include(".rx-story-services")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(start).toBeFocused();
  await checkIntro(page);
  await checkLayout(page);
  expect(errors).toEqual([]);
});

test("Without WebGL, Home keeps the intro and booking and removes unusable controls", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (/webgl/i.test(type)) {
        window.triedWebGL = true;
        return null;
      }
      return getContext.call(this, type, ...args);
    };
  });
  await page.goto("/");
  await expect(page.locator(".rx-home-hero")).toBeVisible();
  await checkIntro(page);
  expect(await page.evaluate(() => Boolean(window.triedWebGL))).toBe(false);
  await button(page, startLabel).click();
  await page.waitForFunction(() => window.triedWebGL);
  for (const name of ["Open case", "Close case", startLabel, "Back"])
    await expect(button(page, name)).toBeHidden();
  await checkIntro(page);
  await checkLayout(page);
});
