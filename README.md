# Student Task Manager

## Team Members

* Godfred Sefa Aboagye
* Celine Mafigu
* Davi Ferreira do Vale

## Project Overview

Student Task Manager is a web application designed to help students organize assignments, projects, exams, and personal tasks. Users can create, search, update, and delete tasks while tracking progress through an interactive dashboard.

The application was developed as part of the WDD 430 Group Project using Next.js, TypeScript, MongoDB Atlas, and Tailwind CSS.

## Features

### Task Management

* Create new tasks
* View all tasks
* Search tasks by title
* Update task status
* Delete tasks

### Dashboard

* Total Tasks counter
* Completed Tasks counter
* Pending Tasks counter

### Navigation

* Home page
* About page

### Database

* MongoDB Atlas integration
* Persistent task storage

## Technologies Used

* Next.js
* TypeScript
* MongoDB Atlas
* Tailwind CSS
* React

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd student-task-manager
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
MONGODB_URI=your_mongodb_connection_string
```

Run the application:

```bash
npx next dev --webpack
```

Open:

```text
http://localhost:3000
```

## Project Structure

```text
app/
├── api/
│   └── tasks/
├── about/
├── layout.tsx
├── page.tsx

components/
├── TaskCard.tsx
└── TaskForm.tsx

lib/
└── mongodb.ts
```

## CRUD Operations

### Create

Users can create new tasks.

### Read

Users can view all stored tasks.

### Update

Users can change task status between Pending and Completed.

### Delete

Users can permanently remove tasks.

## Future Improvements

* Due dates
* Task categories
* User authentication
* Task filtering
* Notifications

## License

This project was created for educational purposes as part of the WDD 430 course project.
