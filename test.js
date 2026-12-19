// test.js
const assert = require('assert');
const { p, login, d } = require('./app');

assert.strictEqual(p(5, 10000), 50000);
assert.strictEqual(p(-1, 10000), 0);
assert.strictEqual(d(200000), 180000);
assert.strictEqual(d(50000), 50000);
console.log('All tests passed!');