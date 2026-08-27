const test = require('node:test');
const assert = require('node:assert/strict');
const TaskService = require('../src/taskService');
const { ValidationError, NotFoundError } = require('../src/errors');

function createService() {
  let tasks = [];
  return new TaskService({
    getAll: () => tasks,
    save: (nextTasks) => { tasks = nextTasks; }
  });
}

test('adds a task with a clean title and an incomplete status', () => {
  const task = createService().addTask('  Learn JavaScript  ');
  assert.equal(task.id, 1);
  assert.equal(task.title, 'Learn JavaScript');
  assert.equal(task.completed, false);
});

test('rejects a blank task title', () => {
  assert.throws(() => createService().addTask('   '), ValidationError);
});

test('completes an existing task', () => {
  const service = createService();
  service.addTask('Write tests');
  assert.equal(service.completeTask(1).completed, true);
});

test('reports a missing task', () => {
  assert.throws(() => createService().deleteTask(99), NotFoundError);
});
