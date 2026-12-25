# Interactive To-Do List — Rishabh Rawat

A responsive task manager built with HTML, CSS, and vanilla JavaScript. Tasks can be added, marked complete, deleted, filtered, and saved in the browser using localStorage.

## Files
- `index.html` — semantic page structure
- `style.css` — responsive styling
- `app.js` — DOM events, task state, rendering, and localStorage

## Run locally
Open `index.html` in a browser, or use VS Code with the Live Server extension.

## How data is saved and loaded
The app keeps tasks in a JavaScript array. `saveTasks()` stores the array in localStorage using `JSON.stringify()`. At startup, `loadTasks()` reads the stored string and converts it back with `JSON.parse()` inside a try/catch block. Tasks therefore remain after a page reload in the same browser. They are stored locally on the visitor's device, not in a cloud database.

## Publish with GitHub Pages
1. Create a public repository, for example `rishabh-rawat-todo-app`.
2. Upload `index.html`, `style.css`, `app.js`, and this README to the repository root.
3. Open Settings → Pages.
4. Choose Deploy from a branch, branch `main`, folder `/(root)`, then Save.
5. Your live app URL will be `https://YOUR_GITHUB_USERNAME.github.io/rishabh-rawat-todo-app/`.

## Test checklist
- Add a task and reject blank input.
- Mark a task complete and undo it.
- Delete a task and clear completed tasks.
- Try All, Active, and Completed filters.
- Reload the page and confirm tasks remain.
- Open in a private/incognito window and confirm it starts with an empty list.
