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

# todo-api

Express-based TODO API with user authentication and MongoDB persistence.

**Short summary:** This API provides user registration/login (JWT) and CRUD operations for TODO items backed by MongoDB. The `/todos` routes are protected and require a Bearer token returned by the `/auth/login` endpoint.

**Tech stack**: Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs

**License**: ISC

---

**Project layout (important files)**

- `index.js` - application entry; connects to MongoDB and starts the server.
- `src/config/database.js` - MongoDB connection helper (uses `MONGODB_URI`).
- `src/app.js` - Express app: JSON middleware, routes, and error handler.
- `src/routes/authRoutes.js` - auth routes: `/auth/register`, `/auth/login`.
- `src/routes/todoRoutes.js` - protected TODO routes (requires JWT auth).
- `src/controllers/authController.js` - register/login handlers.
- `src/controllers/todoController.js` - CRUD handlers for TODOs (uses `Todo` Mongoose model).
- `src/models/User.js`, `src/models/Todo.js` - Mongoose models.
- `src/middleware/auth.js` - JWT auth middleware (reads `JWT_SECRET`).
- `src/middleware/errorHandler.js` - centralized error handler.

---

## Prerequisites

- Node.js (recommended >= 16)
- npm
- A MongoDB connection (local or Atlas). You need a `MONGODB_URI` that the app can use.

## Setup

1. Install dependencies:

```powershell
npm install
```

2. Create a `.env` file at the project root with at least the following variables:

```
PORT=3000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net
JWT_SECRET=your_jwt_secret_here
```

3. Start the app (development):

```powershell
npm run dev
```

Or start normally:

```powershell
npm start
```

The server logs the listening URL, e.g. `http://localhost:3000`.

If the app fails to start, see the Troubleshooting section below.

---

## Authentication

- POST `/auth/register` - create a user
  - Body: `{ "username": "alice", "password": "secret123" }`
  - Response: `201` on success

- POST `/auth/login` - login and receive a JWT
  - Body: `{ "username": "alice", "password": "secret123" }`
  - Response: `200` with `{ token: "<jwt>", user: { username } }`

Use the returned token for protected routes in an `Authorization` header:

```
Authorization: Bearer <token>
```

---

## TODO API (authenticated)

All TODO endpoints require a valid JWT in the `Authorization` header. The API stores TODOs per-user.

- GET `/todos`
  - Response: `200` `{ todos: [ { _id, task, completed, user, createdAt, updatedAt } ] }`

- GET `/todos/:id`
  - Response: `200` `{ todo: { ... } }` or `404` if not found

- POST `/todos`
  - Body: `{ "task": "Buy milk" }`
  - Validation: `task` must be a non-empty string and unique per user
  - Response: `201` `{ message: "task created", todo: { ... } }`

- PUT `/todos/:id`
  - Body: `{ "task": "New task", "completed": true }` (either field optional)
  - Response: `200` `{ todo: { ... } }` or `404`

- DELETE `/todos/:id`
  - Response: `200` `{ message: "todo deleted" }` or `404`

Validation errors return `400`, duplicates return `409`, auth failures return `401`.

---

## Example requests (PowerShell / curl)

Register a user:

```powershell
curl -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d '{"username":"alice","password":"secret123"}'
```

Login:

```powershell
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{"username":"alice","password":"secret123"}'
```

Create a todo (replace <token> with JWT):

```powershell
curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"task":"Do homework"}'
```

Get todos:

```powershell
curl http://localhost:3000/todos -H "Authorization: Bearer <token>"
```

Update a todo:

```powershell
curl -X PUT http://localhost:3000/todos/<id> -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"task":"Buy milk","completed":true}'
```

Delete a todo:

```powershell
curl -X DELETE http://localhost:3000/todos/<id> -H "Authorization: Bearer <token>"
```

---

## Development & linting

- `npm run dev` — run with `nodemon` (auto-reload)
- `npm run lint` — run ESLint
- `npm run format` — run Prettier to format files

Additions you may want while developing:

- Postman/Insomnia collection for the endpoints
- Unit/integration tests (e.g., Jest + supertest)

---

## Troubleshooting

- App fails to connect to MongoDB: ensure `MONGODB_URI` is correct and reachable. For Atlas, whitelist your IP or enable access.
- Auth failures: set `JWT_SECRET` in `.env`.
- `npm run dev` exits immediately: check console output for the thrown error (missing env vars, DB connection errors). You can temporarily start without DB by adding a try/catch in `index.js` or providing a valid `MONGODB_URI`.

If you want to run the API without a database for quick testing, you can mock or temporarily swap the controller logic — but the current code expects MongoDB.

---

## Where to look next in the code

- `src/controllers/authController.js` — register/login logic and JWT issuance
- `src/middleware/auth.js` — how the JWT is parsed and `req.userId` is attached
- `src/controllers/todoController.js` — CRUD logic and validation for todos
- `src/config/database.js` — MongoDB connect helper

---

## Contributing / Next steps

- Add tests and a CI workflow (GitHub Actions)
- Harden input validation (`express-validator` or `Joi`)
- Add API documentation (OpenAPI/Swagger)

---

If you want, I can also:

- add a `.env.example` file
- create a Postman/Insomnia collection
- add a basic GitHub Actions workflow that runs lint/tests
