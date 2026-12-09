import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parse,stringify} from '@sxl-lang/core';
import {records} from '../scripts/corpus.mjs';
import {readFileSync, mkdtempSync, cpSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('all examples preserve source values and export is deterministic',()=>{
 const rows=records(); assert.ok(rows.length>=15);
 assert.deepEqual(rows,records());
 assert.equal(new Set(rows.map(r=>JSON.stringify(r))).size,rows.length);
 assert.equal(rows.map(r=>JSON.stringify(r)).join('\n')+'\n',readFileSync('training/records.jsonl','utf8'));
});
test('malformed syntax rejected',()=>{for(const s of ['@table(a,b)[1]','{a:1,a:2}','@table(a,a)[1|2]','[1,]','NaN','Infinity']) assert.throws(()=>parse(s));});
test('reserved strings, Unicode and nested values',()=>assert.deepEqual(parse('{a:"true",b:"雪",c:[{x:null}]}'),{a:'true',b:'雪',c:[{x:null}]}));
test('seeded round trips',()=>{let seed=123456789;const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};for(let i=0;i<200;i++){const v=[{id:next(),label:['雪','true','a|b','hello'][next()%4],active:!!(next()%2),nested:[null,-0.5,Number.MAX_SAFE_INTEGER]}];assert.deepEqual(parse(stringify(v)),v);assert.deepEqual(parse(stringify(v,false)),v);}});
test('corrupted corpus is rejected',()=>{const root=mkdtempSync(join(tmpdir(),'sxl-corpus-'));try{cpSync('examples',root,{recursive:true});const p=join(root,'infrastructure','server-inventory','data.sxl');writeFileSync(p,'[]');assert.throws(()=>records(root));}finally{rmSync(root,{recursive:true,force:true});}});
