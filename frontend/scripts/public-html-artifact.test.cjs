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
test('complete local candidate validates',()=>assert.equal(validate(root).routes.length,7));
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
