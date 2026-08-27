const path = require('node:path');
const TaskRepository = require('./taskRepository');
const TaskService = require('./taskService');
const { ValidationError, NotFoundError } = require('./errors');

const dataFile = path.join(__dirname, '..', 'data', 'tasks.json');
const service = new TaskService(new TaskRepository(dataFile));
const [command, ...arguments_] = process.argv.slice(2);

function showHelp() {
  console.log(`Task Manager commands:\n  npm start -- add "Sample Task"\n  npm start -- list\n  npm start -- complete 1\n  npm start -- delete 1`);
}

function printTasks(tasks) {
  if (tasks.length === 0) return console.log('No tasks yet. Add one with the add command.');
  tasks.forEach((task) => console.log(`${task.completed ? '[x]' : '[ ]'} ${task.id}: ${task.title}`));
}

try {
  switch (command) {
    case 'add':
      console.log(`Added task ${service.addTask(arguments_.join(' ')).id}.`);
      break;
    case 'list':
      printTasks(service.listTasks());
      break;
    case 'complete':
      console.log(`Completed task ${service.completeTask(arguments_[0]).id}.`);
      break;
    case 'delete':
      service.deleteTask(arguments_[0]);
      console.log('Task deleted.');
      break;
    default:
      showHelp();
      process.exitCode = command ? 1 : 0;
  }
} catch (error) {
  if (error instanceof ValidationError || error instanceof NotFoundError) {
    console.error(`Error: ${error.message}`);
  } else {
    console.error(`Unexpected error: ${error.message}`);
  }
  process.exitCode = 1;
}
