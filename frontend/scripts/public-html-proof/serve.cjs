// Loopback-only; exact services proof plus existing compiled static assets.
const http = require("node:http"), fs = require("node:fs"), path = require("node:path"), os = require("node:os");
const build = path.resolve(__dirname,"../../build"), proof = path.join(os.tmpdir(),"rushx-public-html-proof");
http.createServer((req,res) => {
  const url = new URL(req.url,"http://127.0.0.1");
  let file;
  if (url.pathname === "/services") file = path.join(proof,"services/index.html");
  else if (url.pathname === "/proof.js") file = path.join(proof,"proof.js");
  else if (url.pathname.startsWith("/static/") || url.pathname.startsWith("/assets/")) {
    file = path.resolve(build,"." + url.pathname);
    if (!file.startsWith(build+path.sep)) file = null;
  }
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) {res.writeHead(404);res.end("Local proof: route not served");return;}
  const ext=path.extname(file); const type={".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".webp":"image/webp"}[ext]||"application/octet-stream";
  res.writeHead(200,{"Content-Type":type,"Cache-Control":"no-store"}); fs.createReadStream(file).pipe(res);
}).listen(4189,"127.0.0.1",()=>console.log("Local proof http://127.0.0.1:4189/services"));
