import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {parse,canonicalize} from '@sxl-lang/core';
const fixtures=[];
for(const domain of readdirSync('examples').sort()) for(const id of readdirSync(join('examples',domain)).sort()){
 const sxl=readFileSync(join('examples',domain,id,'data.sxl'),'utf8');
 fixtures.push({id:domain+'/'+id,sxl});
}
for(const [i,f] of JSON.parse(readFileSync('training/generated-fixtures.json','utf8')).entries()) fixtures.push({id:'generated/'+i,sxl:f.sxl});
assert.equal(fixtures.length,225);
for(const f of fixtures){
 const value=parse(f.sxl), canonical=canonicalize(value);
 assert.deepEqual(parse(canonical),value);
 assert.equal(canonicalize(parse(canonical)),canonical);
 f.hex=Buffer.from(canonical,'utf8').toString('hex').toUpperCase();
}
writeFileSync('training/generated-canonical.json',JSON.stringify(fixtures,null,2)+'\n');
console.log('Validated '+fixtures.length+' canonical round trips');
