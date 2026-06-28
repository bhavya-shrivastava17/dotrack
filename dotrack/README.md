# DoTrack — Task Tracker

A full-stack MERN task tracker application built for the CollEdge Connect internship assignment.

**Live Demo:** [your-render-url.onrender.com]  
**GitHub:** [your-repo-link]

---

## Tech Stack

- **Frontend:** React 18 + Vite, Context API, Axios
- **Backend:** Node.js + Express.js (ESM)
- **Database:** MongoDB Atlas + Mongoose
- **Deployment:** Render (Backend) + Render Static Site (Frontend)

## Features

### Mandatory
- ✅ Create, View, Update & Delete Tasks (CRUD)
- ✅ Form validation (client + server side)
- ✅ REST API (`/api/tasks`)
- ✅ MongoDB integration via Mongoose
- ✅ Responsive UI (mobile + desktop)
- ✅ Dynamic updates without page refresh
- ✅ Deployed frontend + backend on public URLs

### Bonus
- ✅ Filter by status & priority
- ✅ Sort by date, priority, title
- ✅ Search tasks by title/description
- ✅ Task tags
- ✅ Due date with overdue detection
- ✅ One-click status cycling on cards
- ✅ Optimistic UI updates
- ✅ Loading skeletons
- ✅ Stats summary in header
- ✅ Environment variables

---

## Local Setup

### 1. Clone & install

```bash
git clone <your-repo>
cd dotrack

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 2. Set up environment variables

**backend/.env**
```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/dotrack?retryWrites=true&w=majority
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Run

```bash
# Terminal 1 - backend
cd backend && npm run dev

# Terminal 2 - frontend
cd frontend && npm run dev
```

Visit `http://localhost:5173`

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (supports `?status=`, `?priority=`, `?sort=`, `?order=`, `?search=`) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| PATCH | `/api/tasks/:id/status` | Update status only |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/health` | Health check |

---

## Deployment on Render

### Backend
1. New → **Web Service** → connect repo → set root dir: `backend`
2. Build: `npm install` | Start: `npm start`
3. Env vars: `MONGODB_URI`, `NODE_ENV=production`, `FRONTEND_URL=<your-frontend-url>`

### Frontend
1. New → **Static Site** → connect repo → set root dir: `frontend`
2. Build: `npm run build` | Publish dir: `dist`
3. Env var: `VITE_API_URL=<your-backend-url>/api`

---

## Project Structure

```
dotrack/
├── backend/
│   ├── src/
│   │   ├── controllers/taskController.js
│   │   ├── models/Task.js
│   │   ├── routes/tasks.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/ (Header, FilterBar, TaskCard, TaskList, TaskModal)
    │   ├── context/TaskContext.jsx
    │   ├── utils/api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    └── package.json
```
