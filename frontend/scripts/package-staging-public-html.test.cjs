const {test,before,after}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {packageComponent}=require('./package-staging-public-html.cjs');
let temp,candidate,sha;
before(()=>{
 temp=fs.mkdtempSync(path.join(os.tmpdir(),'rushx-package-test-'));
 candidate=path.join(temp,'candidate');
 fs.cpSync(fs.readFileSync(path.join(os.tmpdir(),'rushx-public-html-candidate-path'),'utf8'),candidate,{recursive:true});
 // Unit fixture only: normalise the copied provenance flag for local dirty-tree tests.
 const file=path.join(candidate,'public-html-manifest.json'),manifest=JSON.parse(fs.readFileSync(file));
 manifest.dirty=false;sha=manifest.sourceSha;fs.writeFileSync(file,JSON.stringify(manifest));
});
after(()=>fs.rmSync(temp,{recursive:true,force:true}));
function target(){const dir=fs.mkdtempSync(path.join(temp,'frontend-'));fs.copyFileSync(path.join(candidate,'app-shell.html'),path.join(dir,'index.html'));return dir;}
test('packages component without replacing original index and rejects a second copy',()=>{
 const dir=target(),before=fs.readFileSync(path.join(dir,'index.html'));
 packageComponent(candidate,dir,sha);
 assert.deepEqual(fs.readFileSync(path.join(dir,'index.html')),before);
 assert.deepEqual(fs.readFileSync(path.join(dir,'public-html/index.html')),fs.readFileSync(path.join(candidate,'index.html')));
 assert.throws(()=>packageComponent(candidate,dir,sha),/already packaged/);
});
test('rejects source mismatch',()=>assert.throws(()=>packageComponent(candidate,target(),'f'.repeat(40)),/SHA mismatch/));
test('rejects unrelated root build',()=>{const dir=target();fs.writeFileSync(path.join(dir,'index.html'),'different build');assert.throws(()=>packageComponent(candidate,dir,sha),/Root build/);});
test('rejects dirty source',()=>{
 const file=path.join(candidate,'public-html-manifest.json'),saved=fs.readFileSync(file),m=JSON.parse(saved);
 try{m.dirty=true;fs.writeFileSync(file,JSON.stringify(m));assert.throws(()=>packageComponent(candidate,target(),sha),/Dirty/);}finally{fs.writeFileSync(file,saved);}
});
