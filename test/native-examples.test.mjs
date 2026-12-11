import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {parse,stringify,canonicalize,toJSON,NativeJSONError} from '@sxl-lang/core';
const rows=JSON.parse(readFileSync('native-examples/records.json','utf8'));
const profile='sxl-core-0.3-canonical-1';
test('native examples preserve exact identity',()=>{
 assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 assert.equal(rows.length,4);
 for(const r of rows){
  assert.equal(r.specVersion,'0.3'); assert.equal(r.license,'Apache-2.0');
  assert.ok(r.provenance && r.question && r.answer);
  const value=parse(r.sxl);
  assert.equal(canonicalize(value,{profile}),r.canonical);
  assert.equal(canonicalize(parse(stringify(value)),{profile}),r.canonical);
  assert.throws(()=>canonicalize(value));
  assert.throws(()=>toJSON(r.sxl),NativeJSONError);
 }
});
