// HTTP/HTML checks without executing any JavaScript.
const assert = require("node:assert/strict");
const {JSDOM} = require("jsdom");
(async () => {
  const origin="http://127.0.0.1:4189";
  const response=await fetch(origin+"/services?probe=raw");
  assert.equal(response.status,200);
  const document=new JSDOM(await response.text()).window.document;
  assert.equal(document.querySelectorAll("h1").length,1);
  assert.match(document.querySelector("h1").textContent,/EV charger repair services/);
  for (const city of ["Noida","Faridabad","Gurugram"]) assert.ok(document.querySelector("main").textContent.includes(city));
  assert.equal(document.querySelector('link[rel="canonical"]').href,"https://evchargerrepair.in/services");
  assert.ok(document.querySelector('meta[name="description"]').content.includes("Inspection"));
  assert.ok(document.querySelector('a[href="/repairs/new"]'));
  for (const id of ["pcb","ac","dc","power"]) assert.ok(document.getElementById(id));
  for (const path of ["/app/profile","/repairs/new","/admin","/unknown"]) assert.equal((await fetch(origin+path)).status,404);
  for (const el of document.querySelectorAll('script[src],link[rel="stylesheet"]')) {
    assert.equal((await fetch(origin+(el.getAttribute("src")||el.getAttribute("href")))).status,200);
  }
  assert.equal((await fetch(origin+"/api/auth/me")).status,401);
  for (const route of ["/","/about","/how-it-works","/faq","/privacy-policy","/data-deletion"]) {
    const page = await fetch(origin+route);
    assert.equal(page.status,200);
    const doc = new JSDOM(await page.text()).window.document;
    assert.equal(doc.querySelectorAll("h1").length,1);
    assert.ok(doc.querySelector("header nav"));
    assert.ok(doc.querySelector("footer"));
    assert.equal(doc.querySelector('link[rel="canonical"]').href,"https://evchargerrepair.in"+route);
    assert.ok(doc.querySelector('a[href="tel:+918528077908"]'));
    assert.equal(doc.querySelector('[aria-labelledby="coverage-heading"]').hasAttribute('data-nosnippet'),false);
    assert.ok(!doc.body.textContent.includes("synthetic-proof"));
  }
  console.log("PASS full public HTML/shell and raw services HTML, metadata, city/section content, link destinations, asset availability and private/unknown route isolation");
})().catch(error=>{console.error(error);process.exitCode=1;});
