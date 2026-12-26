import {cp,mkdir,rm,writeFile,readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const files=(await readdir('src')).sort();
const digest=createHash('sha256');
for(const name of files)digest.update(name).update(await readFile('src/'+name));
digest.update(await readFile('package.json'));
const release='release/'+digest.digest('hex').slice(0,16);
await rm('dist',{recursive:true,force:true});
await mkdir('dist/'+release,{recursive:true});
await cp('assets','dist/assets',{recursive:true});
await cp('src','dist/'+release,{recursive:true});
// Old cached HTML still receives the compatible entrypoint, while new HTML gets a brand-new path.
await cp('src','dist/src',{recursive:true});
const html=(await readFile('index.html','utf8')).replaceAll('./src/','./'+release+'/');
await writeFile('dist/index.html',html);
await writeFile('dist/.nojekyll','');
console.log('Built static website in dist/ ('+release+')');
