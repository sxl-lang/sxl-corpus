import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generate} from '../scripts/generated.mjs';
test('generated corpus deterministic and balanced',()=>{
 const a=generate();assert.deepEqual(a,generate());assert.equal(a.rows.length,600);assert.equal(a.fixtures.length,200);
 for(const domain of ['infrastructure','itsm','ai-agents','finance','ecommerce'])assert.equal(a.rows.filter(r=>r.exampleId.startsWith(domain+'/')).length,120);
 for(const task of ['generation','comprehension','correction','transformation'])assert.equal(a.rows.filter(r=>r.task===task).length,100);
 assert.equal(a.rows.filter(r=>r.task==='conversion').length,200);
});
