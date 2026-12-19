# TaskFlow – Smart Personal Task Manager

## About The Project

TaskFlow is a Smart Personal Task Management application that helps users organize, manage, and track their daily tasks efficiently.

Users can create an account, log in securely, manage personal tasks, set deadlines, track task progress, and monitor productivity through a dashboard.

## Features

- User Registration and Login
- Secure Authentication using JWT
- Add New Tasks
- Edit and Delete Tasks
- Mark Tasks as Completed or Reopen
- Set Task Priority (Low, Medium, High)
- Set Due Date and Time
- Search Tasks
- Filter Tasks by Priority and Status
- Dashboard with Task Summary
- View and Update User Profile
- Change Password
- User-specific Task Management

## Technologies Used

### Frontend
- React.js
- JavaScript
- Bootstrap
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcryptjs

### Database
- MongoDB Atlas
- Mongoose

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman

## Project Structure

```text
TaskFlow/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Application Modules

1. Authentication Module
2. Task Management Module
3. Dashboard Module
4. Search and Filter Module
5. User Profile Module

## Future Enhancements

- Email Deadline Reminders
- Productivity Streak Tracking
- Dark and Light Mode
- Advanced Productivity Analytics

## Author

**Shruti Jalgaonkar**

MCA Student

## Project Purpose

Developed as a Full Stack Development Internship Project to demonstrate practical knowledge of frontend development, backend APIs, database management, and authentication.
