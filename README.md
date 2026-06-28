# TaskTracker - MERN Stack Task Management App

A production-ready, full-stack task management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Features JWT authentication, full CRUD operations, search/filter/sort capabilities, and a stunning glassmorphism UI.

## ✨ Features

### Authentication
- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes

### Task Management
- Create, read, update, and delete tasks
- Task status tracking: Pending, In Progress, Completed
- Priority levels: Low, Medium, High
- Due date tracking with overdue indicators
- Quick status toggle by clicking the status badge

### Dashboard
- Task statistics overview (Total, Pending, In Progress, Completed, Overdue)
- Search tasks by title or description
- Filter by status and priority
- Sort by newest, oldest, due date, or priority
- Responsive grid layout
- Dynamic updates without page refresh
- Toast notifications
- Loading spinners

## 🛠️ Tech Stack

| Layer          | Technology                     |
| -------------- | ------------------------------ |
| Frontend       | React.js (Vite)                |
| Backend        | Node.js + Express.js           |
| Database       | MongoDB Atlas (Mongoose)       |
| Authentication | JWT + bcryptjs                 |
| HTTP Client    | Axios                          |
| Styling        | Tailwind CSS v4                |
| Dev Tools      | Nodemon, ESLint                |

## 📁 Project Structure

```
TaskTracker/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Register & Login logic
│   │   └── taskController.js  # CRUD task logic
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Task.js            # Task schema
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   └── taskRoutes.js      # Task endpoints
│   ├── .env                   # Environment variables
│   ├── server.js              # Express app entry
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskCard.jsx   # Individual task display
│   │   │   ├── TaskForm.jsx   # Create/edit modal
│   │   │   └── Spinner.jsx    # Loading spinner
│   │   ├── context/
│   │   │   ├── AuthContext.jsx  # Auth state management
│   │   │   └── ToastContext.jsx # Toast notifications
│   │   ├── pages/
│   │   │   ├── Login.jsx      # Login page
│   │   │   ├── Register.jsx   # Register page
│   │   │   └── Dashboard.jsx  # Main dashboard
│   │   ├── services/
│   │   │   └── api.js         # Axios API config
│   │   ├── App.jsx            # Root component & routing
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles & Tailwind
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint             | Description          | Auth     |
| ------ | -------------------- | -------------------- | -------- |
| POST   | `/api/auth/register` | Register new user    | Public   |
| POST   | `/api/auth/login`    | Login user           | Public   |
| GET    | `/api/tasks`         | Get all user tasks   | Required |
| POST   | `/api/tasks`         | Create a task        | Required |
| PUT    | `/api/tasks/:id`     | Update a task        | Required |
| DELETE | `/api/tasks/:id`     | Delete a task        | Required |

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- Git

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd TaskTracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API calls to `http://localhost:5000`.

## 🌐 Deployment

### Backend (Render)
1. Push code to GitHub
2. Create a new Web Service on [Render](https://render.com)
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `PORT`

### Frontend (Vercel)
1. Import project on [Vercel](https://vercel.com)
2. Set root directory to `frontend`
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable if needed for API URL

## 📄 License

ISC
