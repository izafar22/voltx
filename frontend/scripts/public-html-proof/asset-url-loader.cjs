// Reuse URLs emitted by the normal build so server/client image attributes match.
const fs = require('node:fs');
const path = require('node:path');
module.exports = function () {
  const manifestPath = path.join(this.rootContext,'build/asset-manifest.json');
  this.addDependency(manifestPath);
  const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
  const key='static/media/'+path.basename(this.resourcePath);
  const url=manifest.files[key];
  if (!url || !url.startsWith('/static/')) throw new Error('No built asset URL for '+key);
  return 'module.exports = '+JSON.stringify(url)+';';
};
