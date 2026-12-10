# Student Management System (React)

A frontend student-management application built with React, Vite, and browser LocalStorage.

## Requirements
- Node.js (LTS recommended)
- npm
- VS Code or another code editor

## Run the project
1. Extract `student-management-system.zip`.
2. Open the extracted `student-management-system` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Demo login
- Username: `admin`
- Password: `admin123`

## Included modules
- Dashboard
- Student records (create, read, update, delete, search)
- Departments (CRUD and search)
- Courses (CRUD and search)
- Daily attendance (Present, Absent, Late, Excused)
- Marks (assessments, score and calculated grade)
- Reports (counts, average marks, attendance rate, students by department)
- Browser LocalStorage persistence

## Important notes
- This is a learning/demo application. Login is a client-side demo gate, not secure authentication.
- LocalStorage data belongs to the current browser profile on the current device. Clearing browser data can delete it.
- This version does not include a server, shared multi-user database, password security, or role-based authorization.
- Before real institutional use, add a backend API, database (such as MySQL/PostgreSQL), server-side authentication, authorization, validation, backups, and audit logging.
- Student department choices are currently configured in `src/App.jsx` in the `DEPARTMENTS` array. Keep these choices aligned with the department records you create.
- For production, replace browser `alert`/`confirm` dialogs with accessible application dialogs and add automated tests.
