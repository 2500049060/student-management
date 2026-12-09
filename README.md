# Student Management System Using Local Storage

A responsive student academic records application built with HTML5, CSS3 and vanilla JavaScript.

## Features
- Add student ID, name, course and marks.
- Validate required fields, unique student IDs and marks from 0 to 100.
- Display student records dynamically in a table.
- Calculate total students, average marks, highest marks and unique courses.
- Calculate a simple grade from marks.
- Delete records with confirmation.
- Save and load JSON data using browser Local Storage.
- Responsive dashboard layout.

## Project files
- `index.html` – page structure
- `style.css` – styling and responsive layout
- `script.js` – application logic and Local Storage

## Run locally
1. Extract the ZIP file.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser (or use the VS Code Live Server extension).

No backend, database, package installation or API key is required.

## GitHub upload (terminal in VS Code)
Create an empty repository on GitHub first. Then run these commands in this project folder, replacing the URL with your own repository URL:

```bash
git init
git add .
git commit -m "Initial commit: Student Management System"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/student-management-system.git
git push -u origin main
```

To confirm:
```bash
git status
git log --oneline
```

Local Storage is browser-specific and is not a shared online database.
