# TaskManager

A simple React Native app to manage personal tasks, built with TypeScript.

## Features

- View all tasks in a clean list with status indicators
- Add new tasks with title, description, type, date, time and category
- Edit existing tasks
- Mark tasks as completed or pending
- Delete tasks
- Task detail view
- Search tasks by title
- Filter by status: All, Pending, Completed
- Tasks saved locally and persist between sessions
- Pull to refresh fetches latest tasks from API
- Google Sign-In and Guest login

## Tech stack

- React Native 0.76 (CLI) + TypeScript
- React Navigation
- Firebase Authentication
- AsyncStorage
- DateTimePicker
- Vector Icons

## Getting started

### Requirements

- Node.js 18+
- JDK 17
- Android Studio + emulator or physical Android device
- Firebase project with Google and Anonymous auth enabled

### Installation

1. Clone the repository and install dependencies

```bash
git clone <repo-url>
cd TaskManager
npm install
```

2. Add `google-services.json` to `android/app/`

3. Start Metro

```bash
node node_modules/react-native/cli.js start
```

4. Build and run on Android

```bash
cd android && .\gradlew.bat app:installDebug --no-daemon
```

## Project structure

```
src/
  components/   Shared UI components
  constants/    Theme colors
  hooks/        State management and custom hooks
  screens/      App screens
  storage/      Local storage and API layer
  types/        TypeScript types
```

## API

This app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) as the public API. It provides a free `/todos` endpoint that works without authentication, making it a straightforward choice for seeding initial task data.

All task operations are sent to the API:

| Action | Method |
|--------|--------|
| Load tasks | GET /todos?_limit=10 |
| Add task | POST /todos |
| Update task | PUT /todos/:id |
| Delete task | DELETE /todos/:id |

JSONPlaceholder is a mock API so responses are simulated. AsyncStorage handles real local persistence.

## Screenshots

| Login | Task List | Add Task | Task Detail |
|-------|-----------|----------|-------------|
| ![Login](screenshots/login.png) | ![Task List](screenshots/task-list.png) | ![Add Task](screenshots/add-task.png) | ![Task Detail](screenshots/task-detail.png) |
