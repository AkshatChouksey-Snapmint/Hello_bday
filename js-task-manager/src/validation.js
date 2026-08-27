const { ValidationError } = require('./errors');

function validateTitle(title) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new ValidationError('Task title is required.');
  }

  if (title.trim().length > 100) {
    throw new ValidationError('Task title must be 100 characters or fewer.');
  }

  return title.trim();
}

function validateId(id) {
  const parsedId = Number(id);
  if (!Number.isInteger(parsedId) || parsedId < 1) {
    throw new ValidationError('Task id must be a positive whole number.');
  }
  return parsedId;
}

module.exports = { validateTitle, validateId };
