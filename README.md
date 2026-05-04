# Task Tracker

A simple, browser-based task tracker built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just pure web technologies.

## Live Demo
Open `main.html` in any browser to run the app.

## Features
- Add tasks via popup modal
- Edit existing tasks
- Delete tasks
- Mark tasks as completed using checkbox
- Filter tasks by All / Active / Completed
- Data persists after page refresh using localStorage
- Prevents saving empty tasks
- Keyboard support — press Enter to save task
- Responsive — works on mobile, tablet and desktop

## How It Works

### Adding a Task
Click the `+` button — a modal popup appears. Type your task and click Save or press Enter. Task appears in the list immediately.

### Editing a Task
Click the `edit` button on any task — modal reopens with existing text pre-filled. Make changes and click Save.

### Deleting a Task
Click the `delete` button on any task — task is removed immediately from list and localStorage.

### Completing a Task
Check the checkbox next to any task to mark it as completed. Uncheck to mark as active again.

### Filtering Tasks
Use the `all`, `active`, `completed` buttons to filter the task list. Active = incomplete tasks. Completed = finished tasks.

### Data Persistence
All tasks are saved to browser localStorage automatically. Tasks remain after page refresh or closing the browser.

## File Structure
task-tracker/
├── main.html    → App structure
├── style.css    → Styling and layout
└── script.js   → All functionality

## Technologies Used
- HTML5
- CSS3 (Flexbox)
- Vanilla JavaScript
- localStorage API
