const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
const port = 3001;

// Lets Express read a JSON request body into req.body.
app.use(express.json());

// This array is our temporary database. It resets whenever the server restarts.
const tasks = [];
const allowedStatuses = ["todo", "in_progress", "done"];
const editableTaskFields = ["title", "description", "status", "dueDate"];

function isValidDate(value) {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.post("/api/tasks", (req, res) => {
  const { title, description, status, dueDate } = req.body ?? {};

  // Validate the one field every task must have.
  if (typeof title !== "string" || title.trim().length === 0) {
    return res.status(400).json({
      error: "title is required and must be a non-empty string"
    });
  }

  // A client may omit status, but if it sends one, it must be recognised.
  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      error: `status must be one of: ${allowedStatuses.join(", ")}`
    });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({
      error: "description must be a string"
    });
  }

  if (dueDate !== undefined && !isValidDate(dueDate)) {
    return res.status(400).json({
      error: "dueDate must be a valid ISO 8601 date string"
    });
  }

  const now = new Date().toISOString();
  const task = {
    id: randomUUID(),
    title: title.trim(),
    description: typeof description === "string" ? description : null,
    status: status ?? "todo",
    dueDate: dueDate ?? null,
    createdAt: now,
    updatedAt: now
  };

  tasks.push(task);

  return res.status(201).json(task);
});

app.get("/api/tasks", (req, res) => {
  const { status } = req.query;

  // Query parameters arrive as strings. Here status is optional.
  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      error: `status must be one of: ${allowedStatuses.join(", ")}`
    });
  }

  const matchingTasks = status
    ? tasks.filter((task) => task.status === status)
    : tasks;

  return res.status(200).json({
    data: matchingTasks,
    count: matchingTasks.length
  });
});

app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find((task) => task.id === req.params.id);

  if (!task) {
    return res.status(404).json({
      error: "task not found"
    });
  }

  return res.status(200).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const updates = req.body;

  if (typeof updates !== "object" || updates === null || Array.isArray(updates)) {
    return res.status(400).json({ error: "request body must be a JSON object" });
  }

  const receivedFields = Object.keys(updates);
  const unknownFields = receivedFields.filter(
    (field) => !editableTaskFields.includes(field)
  );

  if (receivedFields.length === 0) {
    return res.status(400).json({ error: "provide at least one field to update" });
  }

  if (unknownFields.length > 0) {
    return res.status(400).json({
      error: `cannot update: ${unknownFields.join(", ")}`
    });
  }

  const task = tasks.find((task) => task.id === req.params.id);

  if (!task) {
    return res.status(404).json({ error: "task not found" });
  }

  if (updates.title !== undefined &&
      (typeof updates.title !== "string" || updates.title.trim().length === 0)) {
    return res.status(400).json({
      error: "title must be a non-empty string"
    });
  }

  if (updates.description !== undefined &&
      updates.description !== null && typeof updates.description !== "string") {
    return res.status(400).json({
      error: "description must be a string or null"
    });
  }

  if (updates.status !== undefined && !allowedStatuses.includes(updates.status)) {
    return res.status(400).json({
      error: `status must be one of: ${allowedStatuses.join(", ")}`
    });
  }

  if (updates.dueDate !== undefined &&
      updates.dueDate !== null && !isValidDate(updates.dueDate)) {
    return res.status(400).json({
      error: "dueDate must be a valid ISO 8601 date string or null"
    });
  }

  // Only the fields supplied by the client change; that is PATCH semantics.
  if (updates.title !== undefined) task.title = updates.title.trim();
  if (updates.description !== undefined) task.description = updates.description;
  if (updates.status !== undefined) task.status = updates.status;
  if (updates.dueDate !== undefined) task.dueDate = updates.dueDate;
  task.updatedAt = new Date().toISOString();

  return res.status(200).json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const taskIndex = tasks.findIndex((task) => task.id  === req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "task not found" });
  }

  tasks.splice(taskIndex, 1);

  // 204 responses must not include a response body.
  return res.status(204).send();
});

app.listen(port, () => {
  console.log(`Task API is listening at http://localhost:${port}`);
});
