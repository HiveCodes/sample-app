import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TodoList } from '../todos.js';

test('adds to-dos in order, each not done, with its title trimmed', () => {
  const todos = new TodoList();
  todos.add('  Buy milk ');
  todos.add('Walk the dog');
  assert.deepEqual(todos.all(), [
    { id: 1, title: 'Buy milk', done: false },
    { id: 2, title: 'Walk the dog', done: false },
  ]);
});

test('toggles a to-do done and back', () => {
  const todos = new TodoList();
  const { id } = todos.add('Water the plants');
  assert.equal(todos.toggle(id).done, true);
  assert.equal(todos.toggle(id).done, false);
  assert.equal(todos.toggle(99), null);
});

test('removes a to-do', () => {
  const todos = new TodoList();
  const { id } = todos.add('Call the bank');
  assert.equal(todos.remove(id), true);
  assert.equal(todos.remove(id), false);
  assert.deepEqual(todos.all(), []);
});

test('hands out copies, so callers cannot change the list', () => {
  const todos = new TodoList();
  todos.add('Read a book');
  todos.all()[0].title = 'Changed';
  assert.equal(todos.all()[0].title, 'Read a book');
});
