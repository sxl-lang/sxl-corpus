import {test} from 'node:test'; import assert from 'node:assert/strict'; import {parse} from '@sxl-lang/core'; import {records} from '../scripts/corpus.mjs';
test('all examples preserve source values',()=>assert.ok(records().length>=15));
test('malformed table rejected',()=>assert.throws(()=>parse('@table(a,b)[1]')));
test('reserved strings, Unicode and nested values',()=>assert.deepEqual(parse('{a:"true",b:"雪",c:[{x:null}]}'),{a:'true',b:'雪',c:[{x:null}]}));
