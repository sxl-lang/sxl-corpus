import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {parse} from '@sxl-lang/core';
import {cases} from '../generators/instructions.mjs';
export function generate(){
 const rows=[], fixtures=[];
 for(const c of cases()){
  assert.deepEqual(parse(c.sxl),c.value);
  assert.deepEqual(parse(c.transformedSxl),c.transformed);
  assert.throws(()=>parse(c.malformed));
  rows.push(...c.records);
  fixtures.push({sxl:c.sxl,value:c.value},{sxl:c.transformedSxl,value:c.transformed});
 }
 assert.equal(new Set(rows.map(r=>JSON.stringify(r))).size,rows.length);
 return {rows,fixtures};
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 const {rows,fixtures}=generate();
 const outputs={'training/generated.jsonl':rows.map(r=>JSON.stringify(r)).join('\n')+'\n','training/generated-fixtures.json':JSON.stringify(fixtures,null,2)+'\n'};
 if(process.argv.includes('--write')){mkdirSync('training',{recursive:true});for(const [p,v] of Object.entries(outputs))writeFileSync(p,v);}
 else for(const [p,v] of Object.entries(outputs))assert.equal(readFileSync(p,'utf8'),v);
 console.log('Validated '+rows.length+' generated instruction records');
}
