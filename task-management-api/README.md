# Task Management API — learning project

## Step 1: Run the server

From this folder, install dependencies and start the server:

```bash
npm install
npm start
```

Leave that terminal running. In a second terminal, test the health endpoint:

```bash
curl http://localhost:3001/health
```

Create a task:

```bash
curl -i -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express","description":"Build a task API","dueDate":"2026-09-01T09:00:00.000Z"}'
```

Try an invalid request too:

```bash
curl -i -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"   "}'
```

## Step 2: List tasks

After creating one or more tasks, retrieve them all:

```bash
curl -i http://localhost:3001/api/tasks
```

Optionally filter the list by status:

```bash
curl -i "http://localhost:3001/api/tasks?status=todo"
```

The only supported status values are `todo`, `in_progress`, and `done`.
An unsupported filter, such as `?status=finished`, returns `400 Bad Request`.

## What these steps teach

- `express.json()` parses JSON request bodies.
- `POST /api/tasks` creates a resource.
- The server creates `id` and timestamps; the client does not supply them.
- The `tasks` array is only temporary storage. Restarting Node empties it.
- `201 Created` signals that a task was created successfully.
- `400 Bad Request` is returned when the `title` is missing or invalid.
- A query parameter is useful for changing how a collection is retrieved,
  without making a new endpoint.
- A list response includes `data` (the array) and `count`, which is useful to
  consumers and gives us a place to later add pagination metadata.

## Step 3: Get one task

First, create a task and copy its `id` from the response. Then request that
specific task:

```bash
curl -i http://localhost:3001/api/tasks/YOUR_TASK_ID
```

If no task has that ID, the API returns `404 Not Found`:

```json
{
  "error": "task not found"
}
```

`/api/tasks/:id` has a **path parameter** because the ID identifies a single
resource. By contrast, `?status=todo` is a **query parameter** that filters a
collection.

## Step 4: Update part of a task

`PATCH` changes only the fields you send. It does not require sending a whole
task again.

```bash
curl -i -X PATCH http://localhost:3001/api/tasks/YOUR_TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"status":"in_progress","description":"Started the API routes"}'
```

You can clear an optional value by explicitly sending `null`:

```bash
curl -i -X PATCH http://localhost:3001/api/tasks/YOUR_TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"dueDate":null}'
```

Only `title`, `description`, `status`, and `dueDate` may be updated. The server
owns `id`, `createdAt`, and `updatedAt`; clients must not change them.

`PATCH /api/tasks/:id` uses a path parameter to identify the one task to alter.
`GET /api/tasks?status=todo` uses a query parameter to filter many tasks.

## Step 5: Delete a task

```bash
curl -i -X DELETE http://localhost:3001/api/tasks/YOUR_TASK_ID
```

On success the server returns `204 No Content`. That status deliberately has an
empty body. Requesting the same ID afterward returns `404 Not Found`.

## Endpoint recap

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/tasks` | Create a task |
| `GET` | `/api/tasks` | List tasks; optionally filter with `?status=...` |
| `GET` | `/api/tasks/:id` | Get one task |
| `PATCH` | `/api/tasks/:id` | Partially update one task |
| `DELETE` | `/api/tasks/:id` | Delete one task |

This project is intentionally in-memory: restarting the server deletes all
tasks. A later production-oriented step would replace `tasks` with a database,
add authentication, and ensure every operation is scoped to the authenticated
user.
