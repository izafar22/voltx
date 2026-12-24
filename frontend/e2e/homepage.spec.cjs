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
    if (i === 2) {
      expect(await page.locator(".rx-demo-next").evaluate(
        (el) => getComputedStyle(el, "::after").animationName,
      )).toBe("none");
    }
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

test("Home switches between clear and smoked glass with the theme", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("rushx-theme", "light"));
  await page.goto("/");
  const glass = page.locator(".rx-home-hero .rx-glass-stage");
  const overlay = () => glass.locator(".rx-workshop .rx-story-image").evaluate(
    (el) => getComputedStyle(el, "::after").backgroundImage,
  );
  await expect(glass).toHaveCSS("color", "rgb(16, 27, 24)");
  const mobile = page.viewportSize().width <= 760;
  const chargerTint = () => glass.locator(".rx-workshop .rx-story-image").evaluate(
    (el) => getComputedStyle(el, "::before").backgroundImage,
  );
  const lightTint = await chargerTint();
  if (mobile) expect(lightTint).toContain("radial-gradient");
  else expect(lightTint).toBe("none");
  const clear = await overlay();
  expect(clear).toContain("linear-gradient");
  await button(page, "Switch to dark theme").click();
  await expect(glass).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await expect(glass).toHaveCSS("color", "rgb(251, 252, 255)");
  expect(await overlay()).not.toBe(clear);
  if (mobile) {
    const darkTint = await chargerTint();
    expect(darkTint).toContain("radial-gradient");
    expect(darkTint).not.toBe(lightTint);
  } else {
    expect(await chargerTint()).toBe("none");
  }
  await button(page, "Switch to light theme").click();
  await expect(glass).toHaveCSS("color", "rgb(16, 27, 24)");
  expect(await overlay()).toBe(clear);
  expect(await chargerTint()).toBe(lightTint);
});

test("Home keeps the full intro on desktop and expands it on phones", async ({ page }) => {
  await page.goto("/");
  const lead = page.locator(".rx-intro-copy .rx-lead");
  const details = lead.locator("#home-intro-details");
  const toggle = lead.locator(".rx-intro-toggle");
  await expect(details).toContainText("New Delhi and Delhi NCR");
  if (page.viewportSize().width <= 760) {
    await expect(details).toBeHidden();
    await expect(lead).toHaveText(
      "RushX assesses and repairs chargers for electric scooters, e-rickshaws and cars, subject to technical feasibility. Read more",
      { useInnerText: true },
    );
    await toggle.click();
    await expect(details).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await toggle.click();
    await expect(details).toBeHidden();
  } else {
    await expect(toggle).toBeHidden();
    await expect(details).toBeVisible();
    await expect(lead).toHaveText(
      "RushX assesses and repairs chargers for electric scooters, e-rickshaws and cars, subject to technical feasibility. Serving New Delhi and Delhi NCR, we explain the findings and quotation and seek your approval before repair, with clear progress updates throughout the repair lifecycle. Repair feasibility depends on the model, fault, parts and safe testing.",
      { useInnerText: true },
    );
  }
});

test("Idle Home starts once without moving focus and respects Back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const now = Date.now();
  await page.clock.install({ time: new Date(now) });
  await page.clock.pauseAt(new Date(now + 60000));
  await page.goto("/");
  const hero = page.locator(".rx-home-hero");
  await expect(hero).toBeVisible();
  await page.clock.fastForward(3999);
  await expect(button(page, "Pause animation")).toBeHidden();
  await expect(hero).toHaveAttribute("data-demo", "false");
  await page.clock.fastForward(2);
  await page.clock.resume();
  await expect(button(page, "Pause animation")).toBeVisible({ timeout: 12000 });
  expect(await page.evaluate(() => document.activeElement === document.body && scrollY === 0)).toBe(true);
  await button(page, "Back").click();
  await page.clock.fastForward(6000);
  await expect(button(page, "Pause animation")).toBeHidden();
  await checkIntro(page);
  await expect(hero).toHaveAttribute("data-demo", "false");
});

for (const reason of ["reduced motion", "visitor input", "wheel", "data saver"]) {
  test("Home skips autoplay for " + reason, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: reason === "reduced motion" ? "reduce" : "no-preference" });
    if (reason === "data saver") {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "connection", {
          value: Object.assign(new EventTarget(), { saveData: false }),
        });
      });
    }
    await page.clock.install();
    await page.goto("/");
    if (reason === "visitor input") await page.keyboard.press("Tab");
    await page.clock.fastForward(1000);
    const scripts = [];
    page.on("request", (request) => {
      if (request.resourceType() === "script") scripts.push(request.url());
    });
    if (reason === "wheel") {
      await page.locator(".rx-home-hero").dispatchEvent("wheel", { deltaY: -100 });
    }
    if (reason === "data saver") {
      await page.evaluate(() => {
        for (const enabled of [true, false]) {
          navigator.connection.saveData = enabled;
          navigator.connection.dispatchEvent(new Event("change"));
        }
      });
    }
    await page.clock.fastForward(6000);
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".rx-home-hero")).toHaveAttribute("data-demo", "false");
    await expect(button(page, "Pause animation")).toBeHidden();
    expect(scripts).toEqual([]);
    await expect(page.locator(".rx-charger-poster")).toBeVisible();
    await expect(button(page, startLabel)).toBeEnabled();
    await checkIntro(page);
  });
}

test("Only the paused demo approval glows and approval stops the glow", async ({ page }) => {
  // Match the 3D journey budget on runners using software WebGL.
  test.setTimeout(60000);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await button(page, startLabel).click();
  const next = page.locator(".rx-demo-next");
  const glow = () => next.evaluate((el) => getComputedStyle(el, "::after").animationName);
  await expect(next).toBeVisible({ timeout: 12000 });
  expect(await glow()).toBe("none");
  await page.getByRole("group", { name: "Repair stages" }).getByRole("button", { name: /approv/i }).click();
  await expect.poll(glow).toBe("rx-home-breathe");
  await button(page, "Approve demo repair").click();
  await expect(next).toHaveAccessibleName("See the test", { timeout: 15000 });
  await expect(next).toHaveAttribute("data-awaiting-approval", "false");
  expect(await glow()).toBe("none");
});

test("Call now glows in both themes and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const call = page.locator(".rx-contact .call-now");
  await expect(call).toHaveAttribute("href", /^tel:/);
  const label = call.locator(".call-text");
  const number = call.locator("strong");
  const peak = () => label.evaluate((el) => {
    const pulse = el.getAnimations().find((a) => a.animationName === "rx-call-text-breathe");
    pulse.pause();
    pulse.currentTime = pulse.effect.getTiming().duration / 2;
    return getComputedStyle(el).color;
  });
  const light = "rgb(0, 112, 68)";
  const dark = "rgb(82, 255, 176)";
  const initial = await peak();
  expect([light, dark]).toContain(initial);
  await expect(number).toHaveCSS("color", initial);
  await page.getByRole("button", { name: /Switch to .* theme/ }).click();
  const other = initial === light ? dark : light;
  await expect.poll(peak).toBe(other);
  await expect(number).toHaveCSS("color", other);
  await expect(label).toHaveCSS("animation-name", "rx-call-text-breathe");
  await expect(number).toHaveCSS("animation-name", "none");
  await expect(call.locator("svg")).toHaveCSS("animation-name", "none");
  expect(await call.evaluate((el) => getComputedStyle(el, "::after").boxShadow)).toBe("none");
  await page.getByRole("button", { name: /Switch to .* theme/ }).click();
  await expect(label).toHaveCSS("animation-name", "rx-call-text-breathe");
  await checkLayout(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(label).toHaveCSS("animation-name", "none");
});

test("Losing WebGL does not reclaim focus from the contact row", async ({ page }) => {
  await page.goto("/");
  await button(page, startLabel).click();
  await expect(button(page, "Back")).toBeVisible({ timeout: 12000 });
  const call = page.locator(".rx-contact .call-now");
  await call.focus();
  await page.locator(".rx-charger-canvas").dispatchEvent("webglcontextlost");
  await expect(button(page, "Back")).toHaveCount(0);
  await expect(call).toBeFocused();
  await checkIntro(page);
});

test("Idle FAULT glow follows the poster and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  const glow = page.locator(".rx-idle-fault");
  await expect(glow).toHaveCSS("animation-name", "rx-idle-fault");
  await expect(glow).toHaveCSS("animation-duration", "2.4s");
  await expect(glow).toHaveCSS("animation-play-state", "running");
  expect(await glow.boundingBox()).toEqual(await page.locator(".rx-charger-poster").boundingBox());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(glow).toHaveCSS("animation-name", "none");
});
