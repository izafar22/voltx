// Builds an isolated review candidate; never changes the deployment artifact.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {execFileSync} = require('node:child_process');
const {JSDOM} = require('jsdom');
const {routes,sha256,routeFile,filesIn,validate}=require('./public-html-artifact.cjs');
const frontend=path.resolve(__dirname,'..');
execFileSync(process.execPath,[path.join(__dirname,'public-html-proof/build.cjs'),'--render-only'],{stdio:'inherit'});
const renderer=require(path.join(os.tmpdir(),'rushx-public-html-proof/render.cjs'));
if (JSON.stringify([...routes].sort())!==JSON.stringify([...renderer.paths].sort())) throw new Error('Renderer route contract mismatch');
const output=fs.mkdtempSync(path.join(os.tmpdir(),'rushx-public-html-candidate-'));
fs.cpSync(path.join(frontend,'build'),output,{recursive:true});
const template=fs.readFileSync(path.join(output,'index.html'),'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('Expected empty normal app shell');
fs.writeFileSync(path.join(output,'app-shell.html'),template);
for (const route of routes) {
  const {markup,title,description,robots}=renderer.render(route);
  const doc=new JSDOM(template).window.document;
  doc.title=title;
  const set=(tag,attr,key,value)=>{let el=doc.head.querySelector(`${tag}[${attr}="${key}"]`);if(!el){el=doc.createElement(tag);el.setAttribute(attr,key);doc.head.appendChild(el);}el.setAttribute(tag==='link'?'href':'content',value);};
  const canonical='https://evchargerrepair.in'+route;
  set('meta','name','description',description);
  if(robots) set('meta','name','robots',robots);
  set('link','rel','canonical',canonical);
  for (const [key,value] of Object.entries({'og:title':title,'og:description':description,'og:url':canonical,'og:site_name':'RushX','og:type':'website'})) set('meta','property',key,value);
  const root=doc.getElementById('root'); root.innerHTML=markup;root.setAttribute('data-public-rendered',route);
  const file=path.join(output,routeFile(route));fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,'<!doctype html>\n'+doc.documentElement.outerHTML);
}
const sourceSha=execFileSync('git',['rev-parse','HEAD'],{cwd:frontend,encoding:'utf8'}).trim();
const dirty=Boolean(execFileSync('git',['status','--porcelain'],{cwd:frontend,encoding:'utf8'}).trim());
const files=Object.fromEntries(filesIn(output).map(file=>[file,sha256(fs.readFileSync(path.join(output,file)))]));
fs.writeFileSync(path.join(output,'public-html-manifest.json'),JSON.stringify({format:1,kind:'public-html-candidate',sourceSha,dirty,routes,files},null,2)+'\n');
validate(output,{expectedSha:sourceSha});
if (process.argv.includes('--ci-check')) {
  if (process.env.CI !== 'true' || !process.env.GITHUB_SHA || sourceSha !== process.env.GITHUB_SHA || dirty) throw new Error('CI candidate requires clean exact-source checkout');
  if (!process.env.RUNNER_TEMP) throw new Error('Missing CI temporary directory');
  execFileSync('tar',['-C',output,'-czf',path.join(process.env.RUNNER_TEMP,'public-html-review.tar.gz'),'.']);
}
fs.writeFileSync(path.join(os.tmpdir(),'rushx-public-html-candidate-path'),output);
console.log('VALIDATED local candidate '+output+' (not an approved CI release)');
