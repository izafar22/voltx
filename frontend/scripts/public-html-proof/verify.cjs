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
  for (const path of ["/api/auth/me","/app/profile","/repairs/new","/admin","/unknown"]) assert.equal((await fetch(origin+path)).status,404);
  for (const el of document.querySelectorAll('script[src],link[rel="stylesheet"]')) {
    assert.equal((await fetch(origin+(el.getAttribute("src")||el.getAttribute("href")))).status,200);
  }
  console.log("PASS raw services HTML, metadata, city/section content, link destinations, asset availability and private/unknown route isolation");
})().catch(error=>{console.error(error);process.exitCode=1;});
