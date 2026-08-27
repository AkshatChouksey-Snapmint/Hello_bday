const { NotFoundError } = require('./errors');
const { validateId, validateTitle } = require('./validation');

class TaskService {
  constructor(repository) {
    this.repository = repository;
  }

  listTasks() {
    return this.repository.getAll();
  }

  addTask(title) {
    const tasks = this.repository.getAll();
    const newTask = {
      id: tasks.length === 0 ? 1 : Math.max(...tasks.map((task) => task.id)) + 1,
      title: validateTitle(title),
      completed: false,
      createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    this.repository.save(tasks);
    return newTask;
  }

  completeTask(id) {
    const taskId = validateId(id);
    const tasks = this.repository.getAll();
    const task = tasks.find((item) => item.id === taskId);
    if (!task) throw new NotFoundError(`No task exists with id ${taskId}.`);
    task.completed = true;
    this.repository.save(tasks);
    return task;
  }

  deleteTask(id) {
    const taskId = validateId(id);
    const tasks = this.repository.getAll();
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    if (updatedTasks.length === tasks.length) {
      throw new NotFoundError(`No task exists with id ${taskId}.`);
    }
    this.repository.save(updatedTasks);
  }
}

module.exports = TaskService;
