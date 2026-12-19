const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parseValue, compare } = require('./app.js');

test('aceita vírgula e ponto decimal', () => {
  assert.equal(parseValue(' 12,90 '), 12.9);
  assert.equal(parseValue('0.5'), 0.5);
});

test('rejeita entradas inválidas', () => {
  for (const value of ['', '0', '-1', '1.2,3', 'abc']) assert.equal(parseValue(value), null);
});

test('compara preços equivalentes e calcula a economia', () => {
  assert.deepEqual(compare(3, 4), { winner: 'A', saving: 0.25 });
  assert.equal(compare(25.8, 21.9).winner, 'B');
  assert.equal(compare(0.1 + 0.2, 0.3).winner, null);
});
