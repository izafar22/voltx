// Loopback-only; exact services proof plus existing compiled static assets.
const http = require("node:http"), fs = require("node:fs"), path = require("node:path"), os = require("node:os");
const candidate = process.argv[2];
if (candidate) {
  if (!path.resolve(candidate).startsWith(path.resolve(os.tmpdir())+path.sep)) throw new Error("Candidate must be a local temporary directory");
  require("../public-html-artifact.cjs").validate(candidate);
}
const build = candidate || path.resolve(__dirname,"../../build"), proof = candidate || path.join(os.tmpdir(),"rushx-public-html-proof");
const port = candidate ? 4190 : 4189;
http.createServer((req,res) => {
  const url = new URL(req.url,"http://127.0.0.1");
  if (!["GET","HEAD"].includes(req.method)) {res.writeHead(405);res.end("Local proof: mutations disabled");return;}
  if (url.pathname === "/api/customer/profile") {
    res.writeHead(200,{"Content-Type":"application/json","Cache-Control":"no-store"});
    res.end(JSON.stringify({revision:0,addresses:[],pickup_id:null,delivery_id:null})); return;
  }
  // Only synthetic GET session fixtures, never forwarded to an API.
  if (url.pathname === "/api/auth/me" && req.method === "GET") {
    const ref = new URL(req.headers.referer || "/", "http://127.0.0.1:4189");
    const role = ref.searchParams.get("proof-user");
    const delay = Math.min(2000, Math.max(0, Number(ref.searchParams.get("proof-delay")) || 0));
    const status = role === "error" ? 503 : role === "customer" ? 200 : 401;
    setTimeout(() => {res.writeHead(status,{"Content-Type":"application/json","Cache-Control":"no-store"});res.end(JSON.stringify(status === 200 ? {user_id:"synthetic-proof",role:"customer"} : {detail:"Synthetic proof response"}));}, delay);
    return;
  }
  let file;
  const routes = candidate ? JSON.parse(fs.readFileSync(path.join(proof,"public-html-manifest.json"),"utf8")).routes : JSON.parse(fs.readFileSync(path.join(proof,"routes.json"),"utf8"));
  if (routes.includes(url.pathname)) file = path.join(proof,url.pathname === "/" ? (candidate ? "" : "home") : url.pathname.slice(1),"index.html");
  else if (/^\/(login|app|repairs|owner|admin)(\/|$)/.test(url.pathname)) file = path.join(proof,"app-shell.html");
  else if (url.pathname === "/proof.js") file = path.join(proof,"proof.js");
  else if (["/theme-init.js","/favicon.png","/asset-manifest.json"].includes(url.pathname) || url.pathname.startsWith("/static/") || url.pathname.startsWith("/assets/")) {
    file = path.resolve(build,"." + url.pathname);
    if (!file.startsWith(build+path.sep)) file = null;
  }
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) {res.writeHead(404);res.end("Local proof: route not served");return;}
  const ext=path.extname(file); const type={".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".webp":"image/webp"}[ext]||"application/octet-stream";
  res.writeHead(200,{"Content-Type":type,"Cache-Control":"no-store"}); fs.createReadStream(file).pipe(res);
}).listen(port,"127.0.0.1",()=>console.log(`Local proof http://127.0.0.1:${port}/services`));
