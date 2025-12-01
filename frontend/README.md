# Todo App Frontend

A beautiful, modern React frontend for the Todo API.

## Features

- 🔐 User authentication (Login/Register)
- ✅ Todo management (Create, Read, Update, Delete)
- 🎨 Beautiful, modern UI with Tailwind CSS
- 📱 Fully responsive design
- 🔍 Filter todos (All, Active, Completed)
- ⚡ Real-time progress tracking
- 🎯 Double-click to edit todos
- ✨ Smooth animations and transitions
- 🛡️ Error handling and user feedback
- 🌐 Multi-language support (English & Persian) with RTL layout

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file (optional, defaults to `http://localhost:3000`):

```
VITE_API_URL=http://localhost:3000
```

3. Start the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## Tech Stack

- React 19
- Vite
- React Router DOM
- Axios
- Tailwind CSS

## Project Structure

```
src/
  ├── components/      # React components
  │   ├── Login.jsx
  │   ├── Register.jsx
  │   ├── TodoList.jsx
  │   ├── TodoItem.jsx
  │   ├── TodoForm.jsx
  │   └── ProtectedRoute.jsx
  ├── context/         # React context
  │   └── AuthContext.jsx
  ├── services/        # API services
  │   └── api.js
  └── App.jsx         # Main app component
```

## Usage

1. Register a new account or login
2. Add todos using the input form
3. Toggle completion by clicking the checkbox
4. Edit todos by double-clicking or clicking the Edit button
5. Delete todos with confirmation
6. Filter todos using the filter buttons
7. Track your progress with the progress bar
