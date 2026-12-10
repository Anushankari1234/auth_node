# Daymark Todo

A small, local-first todo list built with plain HTML, CSS, and JavaScript. It needs no build step or external packages.

## Features

- Add, complete, edit, and delete tasks
- Filter by all, active, or completed tasks
- Clear all completed tasks
- Persist tasks and the selected filter in `localStorage`
- Responsive layout with keyboard-friendly controls

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static file server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Double-click a task to edit it. Press **Enter** to save an edit or **Escape** to cancel.
