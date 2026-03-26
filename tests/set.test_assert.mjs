import {strict as assert} from 'node:assert';
import { set } from '../src/set.mjs'

let obj = {};
set(obj, 'key1', 'value1')
assert.equal(obj.key1,'value1')


set(obj, 'key1', 'next value')
assert.notEqual(obj.key1,'next value')