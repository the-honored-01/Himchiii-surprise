import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {bloomFlower,validFlower,freshFlower,waterFlower,FLOWER_KEY} from '../src/flower-model.js';
import {STORAGE_KEY} from '../src/model.js';
test('the moonflower cannot bloom until all three waterings',()=>{
 let s=freshFlower();
 assert.equal(bloomFlower(s).bloomed,false);
 for(let i=0;i<3;i++)s=waterFlower(s);
 assert.equal(waterFlower(s).water,3);
 assert.equal(bloomFlower(s).bloomed,true);
});
test('moonflower storage is distinct from original hugs and invalid progress is sanitized',()=>{
 assert.notEqual(FLOWER_KEY,STORAGE_KEY);
 assert.deepEqual(validFlower({water:1,bloomed:true,chapter:4,kept:true,color:'bad'}),{water:1,bloomed:false,chapter:0,color:'peach',kept:false});
 assert.equal(validFlower({water:3,bloomed:true,kept:true,color:'lilac'}).chapter,4);
});
test('release build uses unique module directory and bundles Three.js locally',async()=>{
 const build=await readFile('scripts/build.js','utf8');
 assert.match(build,/createHash\('sha256'\)/);
 assert.match(build,/three\.module\.min\.js/);
 const app=await readFile('src/app.js','utf8');
 assert.ok(app.indexOf('const activities=')<app.indexOf("$$('[data-open]').forEach"));
});
