import test from 'node:test';import assert from 'node:assert/strict';import {lookup} from './directory.mjs';
test('exact known city and status',()=>{const r=lookup(' Renton ');assert.equal(r.length,1);assert.equal(r[0].status,'not_reverified');assert.equal(r[0].city,'Renton')});
test('unknown does not imply authority',()=>assert.deepEqual(lookup('unknown city'),[]));
test('lookup does not change sources',()=>{let r=lookup('renton');r[0].city='Other';assert.equal(lookup('renton')[0].city,'Renton')});
