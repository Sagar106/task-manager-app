# Task Manager App

- This app manages to do list by allowing users to add, edit and delete a task.
- Users can create new tasks using the Add button.
- Each task is created with a default status of Not Completed.
- When a task is marked as Completed, it is visually displayed with a strikethrough.
- Users have a search option to search a task by its name.
- A filter dropdown enables filtering tasks based on their completion status (Completed / Not Completed).
- Task data is persisted using localStorage, ensuring tasks remain available even after page reloads unless explicitly cleared.
- State management is handled using React’s useState and custom hooks, with task-related logic centralized in a dedicated hook for better maintainability.
- For type safety, I have used typescript. It provides run time error detection and a more maintainable code base as the app scale and grows.
- I have used React-router for navigation, it enables seamless transitions between pages without full reloads and avoiding unnecessary navigation state management.
- For styling, I have used modular css for each component, keeps the styling easily maintainable for separate components avoiding app level styling everytime.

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

# Design Decisions

1. Centralized task logic using a custom hook

- Keeps components lightweight and focused on UI
- Improves separation of concerns
- Makes logic reusable and testable

2. Typescript for type safety and maintainability

- Early detection of type-related bugs during development
- Better IDE autocomplete and developer experience
- Clear contracts between components
- Easier refactoring as the application grows

3. LocalStorage for Lightweight Persistence

- Simple client-side persistence
- No external dependencies

4. Modular Component Architecture

- Pages handle routing-level logic
- Components handle reusable UI
- Hooks manage business logic
- Utils manage external concerns (storage)
- Clean separation of concerns, highly scalable and maintainable

5. CSS Modules for Styling

- Predictable styling
- No class-name collisions
- Easier component reuse

6. React-router for navigation

- Smooth navigation
- Clean URL structure
- Separate pages for task listing and task forms

7. UX focused features

- Instant visual feedback for completed tasks (strike-through)
- Snackbar notifications for user actions
- Search and filter to improve usability for larger task lists

# Source Code and Deployment

- The app is deployed on vercel and is ready for use
- Source code is maintained on Github.

# Instrcutions to run the app

- npm run install
- npm run dev
