# todo-api

A small Express-based TODO API for demonstration and learning purposes.

## Available npm scripts

- `npm start` - run the backend with Node (`node index`).
- `npm run dev` - run both backend and frontend concurrently for development.
- `npm run dev:backend` - run only the backend with `nodemon`.
- `npm run dev:frontend` - run only the frontend development server.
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

This will start both the backend server (port 3000) and frontend development server (port 5173+) concurrently.

To run only the backend:

```powershell
npm run dev:backend
```

To run only the frontend:

```powershell
npm run dev:frontend
```

Or start the backend normally (production mode):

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
