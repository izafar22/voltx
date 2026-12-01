// Disposable loopback Nginx routing contract; never reads or reloads system config.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const http=require('node:http'),net=require('node:net');
const {spawn,execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const {routes,routeFile,validate}=require('./public-html-artifact.cjs');
const {publicLocations}=require('./prepare-public-html-staging.cjs');
const {packageComponent}=require('./package-staging-public-html.cjs');
const listen=server=>new Promise(resolve=>server.listen(0,'127.0.0.1',()=>resolve(server.address().port)));
(async()=>{
  const root=fs.readFileSync(path.join(os.tmpdir(),'rushx-public-html-candidate-path'),'utf8');validate(root);
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rushx-nginx-check-'));
  const packaged=path.join(tmp,'frontend');fs.mkdirSync(packaged);
  fs.copyFileSync(path.join(root,'app-shell.html'),path.join(packaged,'index.html'));
  packageComponent(root,packaged,validate(root).sourceSha);
  execFileSync('python3',['-c',`
import importlib.util,sys
from pathlib import Path
spec=importlib.util.spec_from_file_location('deploy',sys.argv[1]);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
sha=sys.argv[3]
assert m.validate_public_html(Path(sys.argv[2]),dict(public_html=dict(format=1,directory='public-html',source_sha=sha)),sha,required=True)
print('PASS staging component validated by VM helper')
`,path.resolve(__dirname,'../../scripts/deploy-staging.py'),packaged,validate(root).sourceSha],{stdio:'inherit'});
  fs.writeFileSync(path.join(packaged,'release.json'),'synthetic release metadata');
  let child;
  const upstream=http.createServer((req,res)=>{res.writeHead(/^\/(api\/|blog(?:[/?]|$)|sitemap\.xml(?:[?]|$)|llms\.txt(?:[?]|$)|studio-page(?:[?]|$))/.test(req.url)?200:404,{'Content-Type':'text/plain'});res.end('UPSTREAM '+req.url);});
  try {
    const backend=await listen(upstream),probe=net.createServer(),port=await listen(probe);
    await new Promise(resolve=>probe.close(resolve));
    const quote=s=>'"'+s.replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"';
    const config=`pid ${quote(path.join(tmp,'nginx.pid'))};\nerror_log stderr;\nevents {}\nhttp { access_log off; server { listen 127.0.0.1:${port}; root ${quote(path.join(packaged,'public-html'))}; merge_slashes off;\nlocation = /docs { return 404; }\nlocation = /redoc { return 404; }\nlocation = /openapi.json { return 404; }\n${publicLocations()}\nlocation = /release.json { root ${quote(packaged)}; try_files /release.json =404; }\nlocation ~ ^/(login|app|repairs|owner|admin)(/|$) { try_files /app-shell.html =404; }\nlocation /api/ { proxy_pass http://127.0.0.1:${backend}; }\nlocation = /blog { proxy_pass http://127.0.0.1:${backend}; }\nlocation /blog/ { proxy_pass http://127.0.0.1:${backend}; }\nlocation = /sitemap.xml { proxy_pass http://127.0.0.1:${backend}; }\nlocation = /llms.txt { proxy_pass http://127.0.0.1:${backend}; }\nlocation /static/ { try_files $uri =404; }\nlocation /assets/ { try_files $uri =404; }\nlocation / { try_files $uri @studio; }\nlocation @studio { proxy_pass http://127.0.0.1:${backend}; }\n} }`;
    const file=path.join(tmp,'nginx.conf');fs.writeFileSync(file,config);
    const nginx=process.env.NGINX_BIN||'nginx';
    execFileSync(nginx,['-t','-p',tmp+'/','-c',file],{stdio:'inherit'});
    child=spawn(nginx,['-p',tmp+'/','-c',file,'-g','daemon off;'],{stdio:'inherit'});
    const origin=`http://127.0.0.1:${port}`;
    for(let attempt=0;attempt<50;attempt++) {try{await fetch(origin);break;}catch(error){if(attempt===49)throw error;await new Promise(r=>setTimeout(r,100));}}
    for(const route of routes){const res=await fetch(origin+route+'?check=1');assert.equal(res.status,200);assert.equal(await res.text(),fs.readFileSync(path.join(root,routeFile(route)),'utf8'));}
    for(const route of routes.filter(r=>r!=='/')){const res=await fetch(origin+route+'/?check=1',{redirect:'manual'});assert.equal(res.status,308);assert.ok(res.headers.get('location').endsWith(route+'?check=1'));}
    for(const route of ['/login','/app/profile','/repairs/new','/owner','/admin/users']) assert.equal(await (await fetch(origin+route)).text(),fs.readFileSync(path.join(root,'app-shell.html'),'utf8'));
    for(const route of ['/api/auth/me?probe=1','/blog','/blog/example','/sitemap.xml','/llms.txt','/studio-page']) assert.equal(await (await fetch(origin+route)).text(),'UPSTREAM '+route);
    for(const route of ['/missing-page','/static/missing.js','/assets/missing.webp','/Services','//services','/docs','/redoc','/openapi.json']) assert.equal((await fetch(origin+route)).status,404);
    const encoded=await fetch(origin+'/%73ervices?query=1',{redirect:'manual'});
    assert.equal(encoded.status,308);assert.ok(encoded.headers.get('location').endsWith('/services?query=1'));
    assert.equal((await fetch(origin+'/blog/encoded%20slug')).status,200);
    assert.equal((await fetch(origin+'/services?query=%20')).status,200);
    assert.equal(await (await fetch(origin+'/release.json')).text(),'synthetic release metadata');
    assert.equal(fs.readFileSync(path.join(packaged,'index.html'),'utf8'),fs.readFileSync(path.join(root,'app-shell.html'),'utf8'));
    const assets=JSON.parse(fs.readFileSync(path.join(root,'asset-manifest.json')));
    for(const asset of assets.entrypoints) assert.equal((await fetch(origin+'/'+asset)).status,200);
    console.log('PASS isolated Nginx public/query/slash, private shell, assets, upstream URI and 404 routing');
  } finally {
    if(child && child.exitCode===null){child.kill('SIGTERM');await new Promise(resolve=>child.once('exit',resolve));}
    await new Promise(resolve=>upstream.close(resolve));fs.rmSync(tmp,{recursive:true,force:true});
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
