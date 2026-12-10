# Daymark Todo

A small, calm todo list that keeps tasks in the browser. No account or server is required.

## Features

- Add, complete, and delete tasks
- Filter by all, active, or completed
- See remaining-task count and completion progress
- Clear all completed tasks
- Persists tasks in `localStorage`
- Responsive and keyboard-accessible interface

## Run locally

This project uses plain HTML, CSS, and modern JavaScript with no runtime dependencies. Serve the repository root with any static file server, then open `index.html` in a browser. For example, with Python installed:

```sh
python3 -m http.server 3000
```

Open <http://localhost:3000>.

## Checks

```sh
npm test
npm run build
```

`npm run build` copies the static site to `dist/` for deployment.
