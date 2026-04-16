# MERN Stack Website

Full-stack web app using MongoDB, Express, React (JSX), and Node.js.

## Project Structure

```
website/
├── backend/          # Express + MongoDB API
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
└── frontend/         # React (Vite + JSX)
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    └── index.html
```

## Setup & Run

### 1. Install Node.js
Download from https://nodejs.org (LTS version recommended)

### 2. Backend
```bash
cd website/backend
npm install
# Edit .env and set your MONGO_URI and JWT_SECRET
npm run dev
```
Runs on http://localhost:5000

### 3. Frontend
```bash
cd website/frontend
npm install
npm run dev
```
Runs on http://localhost:3000

## API Endpoints

| Method | Route                  | Description        |
|--------|------------------------|--------------------|
| POST   | /api/users/register    | Register new user  |
| POST   | /api/users/login       | Login user         |
| GET    | /api/users/profile     | Get user profile   |

## Requirements
- Node.js 18+
- MongoDB (local or MongoDB Atlas)
