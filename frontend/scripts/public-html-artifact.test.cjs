const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {validate,sha256}=require('./public-html-artifact.cjs');
let root;
before(()=>{const source=fs.readFileSync(path.join(os.tmpdir(),'rushx-public-html-candidate-path'),'utf8');root=fs.mkdtempSync(path.join(os.tmpdir(),'rushx-artifact-test-'));fs.cpSync(source,root,{recursive:true});});
after(()=>fs.rmSync(root,{recursive:true,force:true}));
function mutate(file,change,run,{rehash=false}={}) {
  const filename=path.join(root,file), original=fs.readFileSync(filename);
  const manifestPath=path.join(root,'public-html-manifest.json'), savedManifest=fs.readFileSync(manifestPath);
  try {fs.writeFileSync(filename,change(original.toString()));if(rehash){const m=JSON.parse(savedManifest);m.files[file]=sha256(fs.readFileSync(filename));fs.writeFileSync(manifestPath,JSON.stringify(m));}run();}
  finally {fs.writeFileSync(filename,original);fs.writeFileSync(manifestPath,savedManifest);}
}
test('complete local candidate validates',()=>assert.equal(validate(root).routes.length,11));
test('local candidate cannot pass release approval',()=>assert.throws(()=>validate(root,{release:true}),/not an approved CI release/));
test('rejects a different expected source SHA',()=>assert.throws(()=>validate(root,{expectedSha:'f'.repeat(40)}),/SHA mismatch/));
test('rejects changed bundle bytes',()=>{
  const m=JSON.parse(fs.readFileSync(path.join(root,'asset-manifest.json')));
  mutate(m.files['main.js'].slice(1),s=>s+'\n// tamper',()=>assert.throws(()=>validate(root),/hash mismatch/));
});
test('rejects missing generic shell',()=>{
  const f=path.join(root,'app-shell.html'), bytes=fs.readFileSync(f);
  try {fs.unlinkSync(f);assert.throws(()=>validate(root),/inventory mismatch/);}finally{fs.writeFileSync(f,bytes);}
});
test('rejects route-mismatched HTML even with refreshed checksum',()=>mutate('services/index.html',s=>s.replace('data-public-rendered="/services"','data-public-rendered="/admin"'),()=>assert.throws(()=>validate(root),/Invalid public marker/),{rehash:true}));
test('rejects public snapshot in generic app shell even with refreshed checksum',()=>mutate('app-shell.html',s=>s.replace('<div id="root"></div>','<div id="root"><h1>Public snapshot</h1></div>'),()=>assert.throws(()=>validate(root),/App shell contains/),{rehash:true}));
test('rejects artifact symlinks',()=>{const link=path.join(root,'linked.html');try{fs.symlinkSync('index.html',link);assert.throws(()=>validate(root),/symlink/);}finally{fs.unlinkSync(link);}});

test('Nexon crawler HTML contains exact metadata, indexability and service graph',()=>{
 const {JSDOM}=require('jsdom');
 const doc=new JSDOM(fs.readFileSync(path.join(root,'nexon-ev-charger-repair/index.html'),'utf8')).window.document;
 assert.equal(doc.title,'Tata Nexon EV Charger – Repair & Diagnosis | RushX');
 assert.equal(doc.querySelector('h1').textContent,'Tata Nexon EV Charger Repair in Delhi NCR');
 assert.match(doc.querySelector('meta[name="description"]').content,/Compare repair and replacement options/);
 const links=doc.querySelectorAll('.rx-nexon-guide a');
 assert.equal(links.length,3);
 for(const link of links) assert.ok(doc.querySelector(link.hash));
 assert.match(doc.body.textContent,/3\.3 kW and 7\.2 kW/);
 assert.equal(doc.querySelector('meta[name="robots"]').content,'index,follow');
 const graph=JSON.parse(doc.querySelector('[data-nexon-schema]').textContent)['@graph'];
 assert.deepEqual(graph.map(row=>row['@type']),['LocalBusiness','Service','BreadcrumbList']);
 assert.equal(graph[1].provider['@id'],graph[0]['@id']);
 assert.equal(doc.querySelector('link[rel="canonical"]').href,'https://evchargerrepair.in/nexon-ev-charger-repair');
 assert.ok(doc.body.textContent.includes('not an authorised Tata Motors service centre'));
 assert.equal(doc.querySelector('.rx-nexon-charging-visual').getAttribute('data-flow-active'),'false');
 assert.equal(doc.querySelector('[data-story-asset=nexon] img').getAttribute('width'),'1020');
 assert.ok(doc.querySelector('[data-story-asset=nexon] img').getAttribute('src').includes('nexon-ev-charging-1020.webp'));
 assert.ok(doc.querySelector('.rx-nexon-photo-brand [data-testid=logo]'));
 assert.ok(doc.body.textContent.includes('Image: Tata Motors.'));
 assert.ok(doc.body.textContent.includes('Separately credited'));
 assert.ok(!doc.body.textContent.includes('Public-page imagery is AI-generated and fictional'));
});

test('vehicle guides expose model-specific content before hydration',()=>{
 const {JSDOM}=require('jsdom');
 const questions = new Set();
 for(const [slug,name] of [['tiago','Tata Tiago EV'],['punch','Tata Punch EV'],['mg-windsor','MG Windsor EV']]){
  const route=slug+'-ev-charger-repair';
  const doc=new JSDOM(fs.readFileSync(path.join(root,route,'index.html'),'utf8')).window.document;
  assert.equal(doc.title,name+' Charger – Repair & Diagnosis | RushX');
  assert.equal(doc.querySelector('meta[name="robots"]').content,'index,follow');
  assert.equal(doc.querySelector('h1').textContent,name+' Charger Repair in Delhi NCR');
  assert.equal(doc.querySelectorAll('#equipment .rx-equipment-pair svg').length,2);
  const items = doc.querySelectorAll('.rx-vehicle details summary');
  assert.equal(items.length, 5);
  for (const item of items) {
    assert.ok(!questions.has(item.textContent));
    questions.add(item.textContent);
  }
  assert.ok(doc.querySelector('[data-story-asset="'+slug.replace('mg-', '')+'"] img'));
  assert.equal(doc.querySelector('.rx-nexon-charging-visual').dataset.flowActive,'false');
  const graph=JSON.parse(doc.querySelector('[data-vehicle-schema]').textContent)['@graph'];
  assert.equal(graph[1].url,'https://evchargerrepair.in/'+route);
  assert.equal(graph[1].provider['@id'],graph[0]['@id']);
 }
});
