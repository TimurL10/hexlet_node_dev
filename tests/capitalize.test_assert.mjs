import { strict as assert } from 'node:assert';
import { capitalize } from '../src/capitalize.mjs';

assert.equal(capitalize('hello'), 'Hello');
assert.equal(capitalize(''), '');