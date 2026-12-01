// Adds the validated component to the existing staging package; never deploys.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {validate,sha256}=require('./public-html-artifact.cjs');
function packageComponent(candidate,frontend,sha) {
  const manifest=validate(candidate,{expectedSha:sha});
  if(manifest.dirty!==false) throw new Error('Dirty public HTML candidate');
  const index=path.join(frontend,'index.html'),original=fs.readFileSync(index);
  if(sha256(original)!==sha256(fs.readFileSync(path.join(candidate,'app-shell.html')))) throw new Error('Root build does not match candidate app shell');
  const target=path.join(frontend,'public-html');
  if(fs.existsSync(target)) throw new Error('Public HTML component already packaged');
  fs.cpSync(candidate,target,{recursive:true});
  validate(target,{expectedSha:sha});
  if(sha256(fs.readFileSync(index))!==sha256(original)) throw new Error('Root index changed');
}
module.exports={packageComponent};
if(require.main===module){try{
  const candidate=fs.readFileSync(path.join(os.tmpdir(),'rushx-public-html-candidate-path'),'utf8');
  if(!process.argv[2] || !/^[a-f0-9]{40}$/.test(process.env.GITHUB_SHA||'')) throw new Error('Expected package frontend path and GITHUB_SHA');
  packageComponent(candidate,process.argv[2],process.env.GITHUB_SHA);
}catch(error){console.error(error.message);process.exitCode=1;}}
