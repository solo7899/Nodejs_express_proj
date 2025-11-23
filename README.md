# todo-api

A small Express-based TODO API for demonstration and learning purposes.

## Overview

- **Simple in-memory** TODO list API (no database).
- Provides endpoints to create, read, update, and delete TODO items.
- Intended for learning Express routing, controllers, and middleware.

## Project Structure

- `index.js` - app entry (loads `.env` and starts server).
- `src/app.js` - configures Express app, routes, and middleware.
- `src/routes/todoRoutes.js` - TODO routes.
- `src/controllers/todoController.js` - request handlers and simple in-memory data.
- `src/middleware/errorHandler.js` - basic error handler.

## Prerequisites

- Node.js (>= 16 recommended)
- npm (comes with Node.js)

## Installation

Open a PowerShell terminal in the project root and run:

```powershell
npm install
```

Create a `.env` file to override the default port (optional):

```text
PORT=3000
```

## Available npm scripts

- `npm start` - run the app with Node (`node index`).
- `npm run dev` - run the app with `nodemon` for development.
- `npm test` - placeholder (no tests configured).
- `npm run lint` - run ESLint.
- `npm run format` - run Prettier to format code.

## Running the app

Start the server in development mode:

```powershell
npm run dev
```

Or start normally:

```powershell
npm start
```

By default the server listens on `http://localhost:3000` (or the port set in `.env`).

## API Endpoints

Base path: `/todos`

- GET `/todos` - Get all todos
  - Response: `200` with `{ todos: [...] }`

- GET `/todos/:id` - Get a todo by id
  - Response: `200` with `{ todo: { id, task, completed } }` or `404` if not found

- POST `/todos` - Create a new todo
  - Body: `{ "task": "Some task" }`
  - Response: `201` with `{ message: "task created" }`
  - Validation: `task` must be a non-empty string and not duplicate; otherwise `400` or `409`

- PUT `/todos/:id` - Update todo fields
  - Body: `{ "task": "Updated task", "completed": true }` (either field optional)
  - Response: `200` with `{ todo: ... }` or `404` if not found

- DELETE `/todos/:id` - Delete a todo
  - Response: `200` with `{ message: "todo deleted" }` or `404` if not found

## Example requests (curl)

Get all todos:

```powershell
curl http://localhost:3000/todos
```

Create a todo:

```powershell
curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d '{"task":"Do homework"}'
```

Update a todo:

```powershell
curl -X PUT http://localhost:3000/todos/1 -H "Content-Type: application/json" -d '{"task":"Buy milk","completed":true}'
```

Delete a todo:

```powershell
curl -X DELETE http://localhost:3000/todos/1
```

## Notes & Limitations

- Data is stored in-memory in `src/controllers/todoController.js`; restarting the server resets the data.
- No authentication, validation beyond basic checks in controller, and no persistence.
- Suitable for demos, not production.

## Next steps (suggestions)

- Add persistent storage (SQLite, MongoDB, etc.).
- Add input validation middleware (e.g., `express-validator` or `Joi`).
- Add tests and CI.

## License

- `ISC` (see `package.json`)

## Contact

- For questions or contributions, update the repository or open an issue.
