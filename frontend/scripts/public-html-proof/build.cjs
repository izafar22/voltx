/* Isolated local experiment. Does not modify frontend/build or deployment paths. */
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
const webpack = require("webpack");
const frontend = path.resolve(__dirname, "../..");
const output = path.join(os.tmpdir(), "rushx-public-html-proof");
const compile = config => new Promise((resolve, reject) => {
  const compiler = webpack(config);
  compiler.run((error, stats) => compiler.close(() => {
    if (error || stats.hasErrors()) reject(error || new Error(stats.toString({ all: false, errors: true })));
    else resolve();
  }));
});
const escape = value => value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
(async () => {
  const base = { mode: "production", context: frontend, devtool: false,
    resolve: { alias: { "@": path.join(frontend, "src") }, extensions: [".js", ".jsx", ".json"] },
    module: { rules: [
      { test: /\.jsx?$/, exclude: /node_modules/, use: { loader: require.resolve("babel-loader"), options: {
        babelrc: false, configFile: false, presets: [[require.resolve("@babel/preset-env"), {targets: {node: "current"}}],
          [require.resolve("@babel/preset-react"), {runtime: "automatic"}]] } } },
      { test: /\.css$/, type: "asset/source" },
      { test: /\.svg$/, use: path.join(__dirname,"asset-url-loader.cjs") }
    ] }, performance: { hints: false } };
  await fs.mkdir(path.join(output, "services"), { recursive: true });
  await compile({...base, target: "node", entry: path.join(__dirname,"render.jsx"),
    output: {path: output, filename: "render.cjs", library: {type:"commonjs2"}} });
  if (!process.argv.includes("--render-only")) await compile({...base, target: "web", plugins: [new webpack.DefinePlugin({"process.env": JSON.stringify({NODE_ENV:"production"})})], entry: path.join(__dirname,"client.jsx"),
    output: {path: output, filename: "proof.js"} });
  const renderer = require(path.join(output,"render.cjs"));
  const manifest = JSON.parse(await fs.readFile(path.join(frontend,"build/asset-manifest.json"),"utf8"));
  const css = manifest.files["main.css"];
  if (!css) throw new Error("Missing built stylesheet");
  for (const route of renderer.paths) {
    const {markup,title,description} = renderer.render(route);
    if (!markup.includes('id="public-main"')) throw new Error("Missing public content");
    const canonical = `https://evchargerrepair.in${route}`;
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${escape(canonical)}"><meta property="og:site_name" content="RushX"><link rel="stylesheet" href="${escape(css)}"></head><body><div id="root" data-public-proof="${escape(route)}">${markup}</div><script src="/proof.js" defer></script></body></html>`;
    const directory = path.join(output,route === "/" ? "home" : route.slice(1));
    await fs.mkdir(directory,{recursive:true});
    await fs.writeFile(path.join(directory,"index.html"),html);
  }
  await fs.writeFile(path.join(output,"routes.json"),JSON.stringify(renderer.paths));
  await fs.writeFile(path.join(output,"app-shell.html"),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RushX</title><link rel="stylesheet" href="${escape(css)}"></head><body><div id="root"></div><script src="/proof.js" defer></script></body></html>`);
  console.log(`Local-only public proof: ${output}`);
})().catch(error => {console.error(error); process.exitCode=1;});
