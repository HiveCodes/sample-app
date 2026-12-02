import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server.js';

let server;
let base;

before(async () => {
  server = createApp();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

const call = (path, method = 'GET', body) =>
  fetch(base + path, { method, body: body && JSON.stringify(body), headers: { 'content-type': 'application/json' } });

test('serves the page', async () => {
  const response = await call('/');
  assert.equal(response.status, 200);
  assert.match(await response.text(), /<h1>To-do list<\/h1>/);
});

test('adds, toggles and deletes a to-do through the API', async () => {
  const added = await (await call('/api/todos', 'POST', { title: 'Plan the trip' })).json();
  assert.deepEqual(added, { id: 1, title: 'Plan the trip', done: false });

  const toggled = await (await call(`/api/todos/${added.id}`, 'PATCH')).json();
  assert.equal(toggled.done, true);

  assert.equal((await call(`/api/todos/${added.id}`, 'DELETE')).status, 204);
  assert.deepEqual(await (await call('/api/todos')).json(), []);
});

test('answers 404 for a to-do that does not exist', async () => {
  assert.equal((await call('/api/todos/42', 'PATCH')).status, 404);
  assert.equal((await call('/api/todos/42', 'DELETE')).status, 404);
});

test('answers 400 for a body that is not JSON', async () => {
  const response = await fetch(`${base}/api/todos`, { method: 'POST', body: 'not json' });
  assert.equal(response.status, 400);
});
