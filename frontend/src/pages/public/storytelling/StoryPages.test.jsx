import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import {
  HomeStory,
  ServicesStory,
  JourneyStory,
  AboutStory,
} from "./StoryPages";
import { storyAssets } from "./StoryImage";
import { faqs } from "../content";
// Jest 27 does not resolve this package's exports map. Resolve its CJS entry to
// exercise the installed, real router (including browser history and redirects).
jest.mock(
  "react-router-dom",
  () => {
    global.TextEncoder = require("util").TextEncoder;
    global.TextDecoder = require("util").TextDecoder;
    const path = require("path");
    const fs = require("fs");
    const domDirectory = path.dirname(
      require.resolve("react-router-dom/package.json"),
    );
    // npm may nest react-router under react-router-dom or hoist it.
    const entry = [
      path.join(
        domDirectory,
        "node_modules/react-router/dist/development/index.js",
      ),
      path.join(domDirectory, "../react-router/dist/development/index.js"),
    ].find((file) => fs.existsSync(file));
    return require(entry);
  },
  { virtual: true },
);
let el, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  el = document.createElement("div");
  document.body.appendChild(el);
  root = createRoot(el);
});
afterEach(() => {
  act(() => root.unmount());
  el.remove();
});
function render(Component) {
  act(() =>
    root.render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Component />
      </MemoryRouter>,
    ),
  );
}
test("all four narratives use distinct assets, real routes, and one page heading", () => {
  const used = [];
  for (const Page of [HomeStory, ServicesStory, JourneyStory, AboutStory]) {
    render(Page);
    expect(el.querySelectorAll("h1")).toHaveLength(1);
    for (const figure of el.querySelectorAll("[data-story-asset]"))
      used.push(figure.dataset.storyAsset);
    for (const a of el.querySelectorAll("a.rx-button"))
      expect(a.getAttribute("href")).toBe("/repairs/new");
    expect(el.querySelectorAll(".rx-final")).toHaveLength(0);
  }
  expect(used).toHaveLength(12);
  expect(new Set(used).size).toBe(12);
});
test("only homepage hero and About lead are eager; all scenes reserve geometry and have meaningful alt", () => {
  for (const Page of [HomeStory, ServicesStory, JourneyStory, AboutStory]) {
    render(Page);
    for (const figure of el.querySelectorAll("[data-story-asset]")) {
      const image = figure.querySelector("img"),
        id = figure.dataset.storyAsset;
      expect(image.alt.length).toBeGreaterThan(30);
      expect(Number(image.width)).toBeGreaterThan(0);
      expect(Number(image.height)).toBeGreaterThan(0);
      expect(image.getAttribute("srcset")).toContain("w");
      expect(image.getAttribute("loading")).toBe(
        ["hero", "about"].includes(id) ? "eager" : "lazy",
      );
    }
  }
});
test("original five-step journey remains before the additive eight-stage lifecycle", () => {
  render(JourneyStory);
  const originalSteps = [...el.querySelectorAll(".rx-story-journey > li")];
  expect(originalSteps).toHaveLength(5);
  expect(originalSteps[0].textContent).toContain("Tell us about the fault");
  expect(originalSteps[4].textContent).toContain("Return & documentation");
  const stages = [...el.querySelectorAll("[data-stage]")];
  expect(stages).toHaveLength(8);
  expect(
    originalSteps[4].compareDocumentPosition(stages[0])
      & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(stages.map((stage) => stage.textContent)).toEqual(expect.arrayContaining([
    expect.stringContaining("Request"),
    expect.stringContaining("Accepted"),
    expect.stringContaining("Estimate"),
    expect.stringContaining("Payment"),
    expect.stringContaining("Dispatched"),
  ]));
  act(() => stages[1].dispatchEvent(new MouseEvent("click", { bubbles: true })));
  expect(el.textContent).toContain("Accepted for inspection");
  act(() => stages[3].dispatchEvent(new MouseEvent("click", { bubbles: true })));
  expect(el.textContent).toContain("Your decision");
  expect(el.textContent).toContain("RushX account");
  act(() => stages[7].dispatchEvent(new MouseEvent("click", { bubbles: true })));
  expect(el.textContent).toContain("Return dispatched");
  expect(el.textContent).toContain("Illustrative preview");
  expect(el.textContent).not.toMatch(/₹|12,500|guaranteed repair/i);
});
test("homepage keeps its original closing story without duplicating the lifecycle", () => {
  render(HomeStory);
  expect(el.querySelector(".rx-story-next")).not.toBeNull();
  expect(el.textContent).toContain("Understand the fault.");
  expect(el.textContent).toContain("Approve the next step.");
  expect(el.querySelector(".rx-lifecycle")).toBeNull();
  expect(el.querySelectorAll("[data-stage]")).toHaveLength(0);
});
test("every approved runtime asset matches its review manifest, is local WebP, and stays within budget", () => {
  const manifest = JSON.parse(
    fs.readFileSync(
      path.join(
        process.cwd(),
        "../docs/visual-storytelling/asset-manifest.json",
      ),
      "utf8",
    ),
  );
  expect(manifest.assets).toHaveLength(13);
  for (const asset of manifest.assets) {
    expect(typeof asset.master).toBe("string");
    const master = fs.readFileSync(path.join(process.cwd(), "..", asset.master));
    expect(crypto.createHash("sha256").update(master).digest("hex")).toBe(asset.masterSha256);
    expect(storyAssets[asset.id].outputs).toEqual(asset.outputs);
    for (const output of asset.outputs) {
      expect(output.width).toBeLessThanOrEqual(asset.width);
      const file = fs.readFileSync(
        path.join(process.cwd(), "public", output.src),
      );
      expect(file.toString("ascii", 0, 4)).toBe("RIFF");
      expect(file.toString("ascii", 8, 12)).toBe("WEBP");
      expect(file.length).toBe(output.bytes);
      expect(file.length).toBeLessThanOrEqual(180000);
      expect(crypto.createHash("sha256").update(file).digest("hex")).toBe(
        output.sha256,
      );
    }
  }
});


test("services distinguish priority vehicle categories while retaining equipment anchors and booking", () => {
  render(ServicesStory);
  for (const title of ["E-rickshaw charger repair", "Electric scooter charger repair", "EV car charger repair"]) {
    expect([...el.querySelectorAll("h3")].some((h) => h.textContent === title)).toBe(true);
  }
  for (const id of ["pcb", "ac", "dc", "power"]) expect(el.querySelector(`#${id}`)).not.toBeNull();
  expect(el.textContent).toContain("Return arrangements and any related charges are confirmed separately.");
  expect(el.querySelector('a[href="/repairs/new"]')).not.toBeNull();
});


test("NCR pickup copy identifies the real shop and preserves collection and return conditions", () => {
  render(ServicesStory);
  const coverage = el.querySelector('[aria-labelledby="pickup-heading"]');
  for (const area of ["Delhi", "Noida", "Greater Noida", "Faridabad", "Gurugram (Gurgaon)"]) {
    expect(coverage.textContent).toContain(area);
  }
  expect(coverage.textContent).toContain("Our repair shop is in Jamia Nagar, New Delhi.");
  expect(coverage.textContent).toMatch(/before\s+collection/);
  expect(coverage.textContent).toMatch(/Return arrangements and any related charges are\s+confirmed separately/);
  const pickupFaq = faqs.find(([question]) => question.includes("another NCR city"));
  expect(pickupFaq[1]).toContain("C-29/184");
  expect(pickupFaq[1]).toContain("timing and equipment arrangements are confirmed before collection");
});
