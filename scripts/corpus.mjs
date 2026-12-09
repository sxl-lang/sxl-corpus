import {readFileSync, readdirSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {parse,stringify} from '@sxl-lang/core';
export function records(root='examples') {
 const result=[];
 for(const domain of readdirSync(root).sort()) for(const id of readdirSync(join(root,domain)).sort()){
  assert.match(domain,/^[a-z0-9]+(?:-[a-z0-9]+)*$/); assert.match(id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  const dir=join(root,domain,id);
  const read=name=>readFileSync(join(dir,name),'utf8');
  const m=JSON.parse(read('metadata.json')), source=JSON.parse(read('source.json')), sxl=read('data.sxl');
  assert.equal(m.id,id); assert.equal(m.domain,domain); assert.equal(m.specVersion,'0.2'); assert.equal(m.license,'Apache-2.0');
  for(const key of ['provenance','question','answer']) assert.ok(typeof m[key]==='string' && m[key].trim());
  assert.deepEqual(parse(sxl),source); assert.deepEqual(parse(stringify(source)),source);
  assert.ok(read('README.md').includes(sxl.trim()));
  assert.ok(read('README.md').includes('**Answer:** '+m.answer));
  const base={exampleId:domain+'/'+id,specVersion:m.specVersion,license:m.license};
  result.push({...base,task:'conversion',instruction:'Convert JSON to SXL core 0.2.',input:JSON.stringify(source),output:sxl.trim()},
   {...base,task:'conversion',instruction:'Convert SXL to JSON.',input:sxl.trim(),output:JSON.stringify(source)},
   {...base,task:'comprehension',instruction:m.question,input:sxl.trim(),output:m.answer});
 }
 assert.ok(result.length>0); return result;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 const rows=records(), output=rows.map(x=>JSON.stringify(x)).join('\n')+'\n';
 if(process.argv.includes('--write')) {mkdirSync('training',{recursive:true});writeFileSync('training/records.jsonl',output);}
 else assert.equal(readFileSync('training/records.jsonl','utf8'),output);
 console.log('Validated '+rows.length+' training records');
}
