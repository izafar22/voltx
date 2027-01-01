const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {JSDOM} = require('jsdom');
const routes = ['/', '/services', '/about', '/how-it-works', '/faq', '/privacy-policy', '/data-deletion', '/nexon-ev-charger-repair', '/tiago-ev-charger-repair', '/punch-ev-charger-repair', '/mg-windsor-ev-charger-repair'];
const sha256 = data => crypto.createHash('sha256').update(data).digest('hex');
const routeFile = route => route === '/' ? 'index.html' : route.slice(1) + '/index.html';
function filesIn(root, prefix = '') {
  return fs.readdirSync(path.join(root,prefix),{withFileTypes:true}).flatMap(entry => {
    const relative = path.posix.join(prefix,entry.name);
    if (entry.isSymbolicLink()) throw new Error('Artifact symlink: '+relative);
    if (entry.isDirectory()) return filesIn(root,relative);
    if (!entry.isFile()) throw new Error('Artifact special file: '+relative);
    return [relative];
  });
}
function validate(root, {release = false, expectedSha} = {}) {
  const fail = text => {throw new Error(text);};
  const manifest = JSON.parse(fs.readFileSync(path.join(root,'public-html-manifest.json'),'utf8'));
  if (manifest.format !== 1 || manifest.kind !== 'public-html-candidate') fail('Invalid artifact format');
  if (release) fail('Local candidate is not an approved CI release');
  if (!/^[a-f0-9]{40}$/.test(manifest.sourceSha)) fail('Invalid source SHA');
  if (expectedSha && expectedSha !== manifest.sourceSha) fail('Source SHA mismatch');
  if (JSON.stringify([...manifest.routes].sort()) !== JSON.stringify([...routes].sort())) fail('Public allowlist mismatch');
  const files = filesIn(root).filter(file=>file!=='public-html-manifest.json').sort();
  if (JSON.stringify(Object.keys(manifest.files).sort()) !== JSON.stringify(files)) fail('File inventory mismatch');
  for (const file of files) {
    if (file.split('/').includes('..') || path.isAbsolute(file) || file.includes('proof.js') || file.endsWith('.cjs')) fail('Unsafe/local-only file');
    if (sha256(fs.readFileSync(path.join(root,file))) !== manifest.files[file]) fail('File hash mismatch: '+file);
  }
  const assetManifest=JSON.parse(fs.readFileSync(path.join(root,'asset-manifest.json'),'utf8'));
  for (const file of assetManifest.entrypoints) if (!manifest.files[file]) fail('Missing entrypoint: '+file);
  for (const route of routes) {
    const html=fs.readFileSync(path.join(root,routeFile(route)),'utf8');
    const doc=new JSDOM(html).window.document;
    const node=doc.getElementById('root');
    if (!node || node.getAttribute('data-public-rendered')!==route || node.hasAttribute('data-public-proof')) fail('Invalid public marker');
    if (doc.querySelectorAll('h1').length!==1 || !doc.querySelector('main')?.textContent.trim()) fail('Missing public body');
    if (doc.querySelectorAll('title').length!==1 || doc.querySelectorAll('link[rel="canonical"]').length!==1 || doc.querySelector('link[rel="canonical"]').href!=='https://evchargerrepair.in'+route) fail('Invalid metadata');
    if (doc.querySelectorAll('meta[name="description"]').length!==1 || !doc.querySelector('meta[name="description"]').content) fail('Missing description');
    for (const element of doc.querySelectorAll('script[src],link[rel="stylesheet"],link[rel="icon"],img[src]')) {
      const url=element.getAttribute('src')||element.getAttribute('href');
      if (/^https:\/\//.test(url)) continue;
      if (!url.startsWith('/') || url.startsWith('//') || !manifest.files[url.slice(1)]) fail('Missing/unsafe referenced asset: '+url);
    }
    if (html.includes('synthetic-proof') || html.includes('proof-user=') || html.includes('data-public-proof=')) fail('Synthetic content leaked');
  }
  const shell = new JSDOM(fs.readFileSync(path.join(root,'app-shell.html'),'utf8')).window.document;
  const node=shell.getElementById('root');
  if (!node || node.innerHTML.trim() || node.hasAttribute('data-public-rendered') || shell.querySelector('h1')) fail('App shell contains public snapshot');
  return manifest;
}
module.exports={routes,sha256,routeFile,filesIn,validate};
if (require.main === module) {
  try {const result=validate(process.argv[2],{release:process.argv.includes('--release')});console.log('PASS local candidate '+result.sourceSha);}
  catch(error){console.error(error.message);process.exitCode=1;}
}
