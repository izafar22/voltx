// Offline review packet only. No SSH, deployment, service or live-file operations.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {routes,routeFile,sha256,validate}=require('./public-html-artifact.cjs');
function publicLocations(selected = routes) {
  if (!Array.isArray(selected) || selected.some(route => !routes.includes(route))) throw new Error("Unknown public route");
  return selected.flatMap(route=>{
    const raw=route.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const exact=`location = ${route} {\n    if ($request_uri !~ "^${raw}(?:[?]|$)") { return 308 ${route}$is_args$args; }\n    try_files /${routeFile(route)} =404;\n}`;
    return route==='/'?[exact]:[exact,`location = ${route}/ { return 308 ${route}$is_args$args; }`];
  }).join('\n');
}
const oldExact='location ~ ^/(login|services|about|how-it-works|faq|owner|admin|app|repairs)/?$ { try_files /index.html =404; }';
const oldPrefix='location ~ ^/(app|repairs)/ { try_files /index.html =404; }';
function patchConfig(snapshot) {
  const hosts=snapshot.split('server_name staging.evchargerrepair.in;').length-1;
  if(hosts<1 || hosts>2) throw new Error('Unrecognised staging virtual hosts');
  for(const required of ['root /var/www/rushx-staging/staging;', 'add_header X-Robots-Tag "noindex, nofollow, noarchive" always;',oldExact,oldPrefix]) {
    if(snapshot.split(required).length!==2) throw new Error('Unrecognised/ambiguous staging configuration: '+required);
  }
  if(snapshot.includes('data-public-rendered') || snapshot.includes('app-shell.html')) throw new Error('Configuration already changed');
  // Only replace the two known app fallbacks and insert exact public locations.
  return snapshot.replace('root /var/www/rushx-staging/staging;', 'root /var/www/rushx-staging/staging/public-html;')
    .replace(oldExact,`location = /release.json { root /var/www/rushx-staging/staging; try_files /release.json =404; }\n`+publicLocations()+'\n'+oldExact.replace('/index.html','/app-shell.html'))
    .replace(oldPrefix,oldPrefix.replace('/index.html','/app-shell.html'));
}
function prepare(root,snapshotFile,expectedSha) {
  const manifest=validate(root,{expectedSha});
  if(manifest.dirty!==false) throw new Error('Review packet requires a clean-source candidate');
  const snapshot=fs.readFileSync(snapshotFile,'utf8'),proposed=patchConfig(snapshot);
  const output=fs.mkdtempSync(path.join(os.tmpdir(),'rushx-staging-html-review-'));
  fs.writeFileSync(path.join(output,'nginx.before.conf'),snapshot);
  fs.writeFileSync(path.join(output,'nginx.proposed.conf'),proposed);
  fs.writeFileSync(path.join(output,'review.json'),JSON.stringify({
    status:'review-only-not-authorised-for-activation',sourceSha:manifest.sourceSha,
    artifactManifestSha256:sha256(fs.readFileSync(path.join(root,'public-html-manifest.json'))),
    nginxBeforeSha256:sha256(snapshot),nginxProposedSha256:sha256(proposed),
    requiredBackendFallback:'/var/www/rushx-staging/staging/public-html/app-shell.html',
    unresolved:['Capture and securely back up current FRONTEND_INDEX_HTML selection; do not copy other environment values into Git',
      'Validate full proposed Nginx configuration and existing included snippets on staging before reload',
      'Select exact CI artifact and existing CD coordination; review archive is not a deployment release',
      'Prevent overlapping staging CD switches during paired activation/rollback',
      'Owner approval for live configuration activation; rehearse paired rollback and verify API/Studio/auth']
  },null,2)+'\n');
  return output;
}
module.exports={publicLocations,patchConfig,prepare,oldExact,oldPrefix};
if(require.main===module){try{
  if(process.argv.length!==5 || !/^[a-f0-9]{40}$/.test(process.argv[4])) throw new Error('Usage: node prepare-public-html-staging.cjs CANDIDATE SNAPSHOT EXPECTED_SHA');
  console.log('Review packet only: '+prepare(process.argv[2],process.argv[3],process.argv[4]));
}catch(error){console.error(error.message);process.exitCode=1;}}
