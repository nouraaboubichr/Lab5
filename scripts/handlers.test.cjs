const { test } = require('node:test');
const assert = require('node:assert/strict');
const { root, health } = require('../handlers');

function responseDouble() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
    send(body) { this.body = body; return this; }
  };
}

test('Handler GET / : 200 et message JSON', () => {
  const res = responseDouble();
  root({}, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, { message: 'Hello from CI/CD Lab!' });
});

test('Handler GET /health : 200 et OK', () => {
  const res = responseDouble();
  health({}, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body, 'OK');
});
