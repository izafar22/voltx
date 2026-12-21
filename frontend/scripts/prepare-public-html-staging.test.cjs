const {test}=require('node:test'),assert=require('node:assert/strict');
const {patchConfig,publicLocations,oldExact,oldPrefix}=require('./prepare-public-html-staging.cjs');
const preserved=`server_name staging.evchargerrepair.in;
root /var/www/rushx-staging/staging;
add_header X-Robots-Tag "noindex, nofollow, noarchive" always;
location /api/ { proxy_pass http://127.0.0.1:8000; }
location ^~ /blog/ { proxy_pass http://127.0.0.1:8000; }
location = /payment-assets/example.jpeg { alias /outside/cd/example.jpeg; }
location ~ ^/(docs|redoc|openapi\\.json)(/|$) { return 404; }
location @rushx_staging_app { proxy_pass http://127.0.0.1:8000; }
ssl_certificate /unchanged/certificate;
`;
const original=preserved+oldExact+'\n'+oldPrefix;
test('changes only known app fallbacks and inserts shared public locations',()=>{
 const result=patchConfig(original);
 assert.equal(result.replace('location = /release.json { root /var/www/rushx-staging/staging; try_files /release.json =404; }\n','').replace(publicLocations()+'\n','').replaceAll('/app-shell.html','/index.html').replace('root /var/www/rushx-staging/staging/public-html;', 'root /var/www/rushx-staging/staging;'),original);
 assert.ok(result.includes('root /var/www/rushx-staging/staging/public-html;'));
 assert.ok(result.includes('location = /release.json { root /var/www/rushx-staging/staging;'));
 assert.equal((result.match(/try_files \/app-shell.html/g)||[]).length,2);
});
test('public raw-path guard canonicalises normalized URLs without affecting Studio',()=>{
 assert.ok(publicLocations().includes('return 308 /services$is_args$args;'));
 assert.ok(!publicLocations().includes('location /blog'));
 assert.ok(!publicLocations().includes('return 400'));
});
for(const [name,input] of [['wrong host',original.replace('staging.evchargerrepair.in','evchargerrepair.in')],['changed fallback',original.replace(oldPrefix,'')],['ambiguous config',original+'\n'+oldExact],['already patched',patchConfig(original)]])
 test('rejects '+name,()=>assert.throws(()=>patchConfig(input)));

test('allows the existing separate HTTP redirect virtual host',()=>assert.ok(patchConfig(original+'\nserver { server_name staging.evchargerrepair.in; return 404; }').includes(publicLocations())));

test('emits only the reviewed Nexon increment for an already-activated host',()=>{
 const locations=publicLocations(['/nexon-ev-charger-repair']);
 assert.ok(locations.includes('location = /nexon-ev-charger-repair {'));
 assert.ok(locations.includes('location = /nexon-ev-charger-repair/ { return 308 /nexon-ev-charger-repair$is_args$args; }'));
 assert.ok(!locations.includes('location = /services'));
 assert.throws(()=>publicLocations(['/admin']),/Unknown public route/);
});
