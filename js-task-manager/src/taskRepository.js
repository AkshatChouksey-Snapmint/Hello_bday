const fs = require('node:fs');
const path = require('node:path');

class TaskRepository {
  constructor(filePath) {
    this.filePath = filePath;
  }

  getAll() {
    this.ensureFileExists();
    try {
      const contents = fs.readFileSync(this.filePath, 'utf8');
      const tasks = JSON.parse(contents);
      if (!Array.isArray(tasks)) throw new Error('Expected an array.');
      return tasks;
    } catch (error) {
      throw new Error(`Could not read task data: ${error.message}`);
    }
  }

  save(tasks) {
    try {
      fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
      fs.writeFileSync(this.filePath, JSON.stringify(tasks, null, 2));
    } catch (error) {
      throw new Error(`Could not save task data: ${error.message}`);
    }
  }

  ensureFileExists() {
    if (!fs.existsSync(this.filePath)) this.save([]);
  }
}

module.exports = TaskRepository;
