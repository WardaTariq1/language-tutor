import test from 'node:test';import assert from 'node:assert/strict';import {localReview} from '../feature.js';
test('counts practice words',()=>{assert.match(localReview('Hola mundo.'),/2 words/);});