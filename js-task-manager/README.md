# JavaScript Task Manager CLI

A small command-line task manager built to practise JavaScript fundamentals: modules, input validation, JSON file storage, error handling, and automated tests.

## Requirements

- Node.js 18 or newer

## Setup

```bash
cd js-task-manager
npm install
```

There are no external packages, but `npm install` creates the usual project setup and lets you use the scripts below.

## Usage

```bash
# Add a task
npm start -- add "Learn array methods"

# List tasks
npm start -- list

# Mark task 1 as complete
npm start -- complete 1

# Delete task 1
npm start -- delete 1
```

Tasks are saved as structured JSON in `data/tasks.json`, which is created automatically and ignored by Git so your personal tasks are not committed.

## Tests

```bash
npm test
```

The tests use Node's built-in test runner, so no testing package is needed.

## Project structure

```
src/
  cli.js             command-line input and output
  validation.js      input rules
  taskService.js     task business logic
  taskRepository.js  JSON file reading and writing
  errors.js          custom error types
test/                automated tests
```

## Git and pull-request workflow

Start from the project folder and make one focused change per branch:

```bash
git checkout -b feature/add-task-priority
# make and test your change
git add .
git commit -m "Add task priority"
git push -u origin feature/add-task-priority
```

Then open a pull request from `feature/add-task-priority` into your main branch, review it, and merge it. Keep the `main` branch stable by running `npm test` before each PR.

## Ideas to practise next

- Add a `priority` field with validation.
- Add due dates and filter overdue tasks.
- Add an `edit` command.
- Replace JSON storage with a database once the fundamentals feel comfortable.
