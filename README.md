# Task Manager App

- This app manages to do list by allowing users to add, edit and delete a task.
- New task can be created by clicking on an Add button.
- The task has a default status as not completed, when marked as Completed, the task is striked through
- Users have a search option to search a task by its name.
- The app also provides a filter select option to filter down tasks based on completed or not completed.
- The data of the app (tasks) are persisted using localStorage (on page reloads)
- useState and custom hooks have been used to manage state across the application and centralize the task related fucntionalities in a single place
- For type safety, I have used typescript.

# Component Architecture

src/
│
├── App.tsx # Application root + routing + snackbar state
├── main.tsx # React entry point
│
├── pages/ # Route-level components
│ ├── TaskPage.tsx # Task list, search, filter
│ └── TaskFormPage.tsx # Add/Edit task page
│
├── components/ # Reusable UI components
│ ├── TaskItem/ # Single task card
│ ├── TaskList/ # Task collection
│ ├── AddTaskForm/ # Add/Edit form
│ ├── StatusDropdown/ # Custom status selector
│ ├── FilterDropdown/ # Custom filter selector
│ └── Snackbar/ # Toast notifications
│
├── hooks/
│ └── useTasks.ts # Central hook for task state management
│
├── types/
│ └── task.ts # Type definitions
│
└── utils/
└── storage.ts # LocalStorage helpers

# Styling

- For CSS I have used modular css for each component (as there was no info on using selective libraries)
- The app is deployed on vercel and is ready for use
- The code repo is maintained on Github

# Instrcutions to run the app

- npm run install
- npm run dev
