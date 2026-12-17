# Student Task Tracker

A beginner-friendly React app for tracking homework and study tasks, built to
practice core React concepts (Chapters 1–10 of React Foundations):

- **JavaScript** — helper functions in `src/helpers.js`
- **JSX** — every component's return statement
- **Components** — `Header`, `Stats`, `TaskForm`, `FilterBar`, `TaskList`, `TaskCard`
- **Props** — data and callback functions passed from `App` down to children
- **useState** — form inputs, filters, and the tasks list itself
- **Event Handling** — `onChange`, `onSubmit`, `onClick` handlers throughout
- **Conditional Rendering** — empty states, overdue badges, the overdue stat card
- **Lists & Keys** — `tasks.map()` in `TaskList` with a unique `key` per row
- **Forms & Controlled Inputs** — `TaskForm` and `FilterBar`
- **useEffect** — persists tasks to `localStorage` whenever they change

## Features

- Add tasks with a title, subject, due date, priority, and status
- Edit a task's status directly from the table (Pending / In Progress / Completed)
- Delete tasks
- Search by title
- Filter by status and subject
- Sort by due date, priority, or title
- Overdue tasks are flagged automatically
- Progress bar and summary stat cards
- Tasks persist across page reloads (saved to `localStorage`)

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
student-task-tracker/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Top-level state & logic
    ├── index.css         # All styling
    ├── helpers.js         # Plain JS helper functions & constants
    └── components/
        ├── Header.jsx
        ├── Stats.jsx
        ├── TaskForm.jsx
        ├── FilterBar.jsx
        ├── TaskList.jsx
        └── TaskCard.jsx
```
