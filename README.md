# Task Manager – MERN Stack

Author: Shourya Khandelwal  |  Repo: https://github.com/Shourya765/mern-task-manager

Full-stack task manager built with **MongoDB, Express, React and Node.js**.
Covers: REST API (CRUD), React SPA with routing, and JWT authentication with protected routes.

![Demo](docs/demo.gif)

## Features
- CRUD for tasks (Mongoose validation, filtering, search, pagination)
- Signup / login with bcrypt-hashed passwords
- JWT stored in an **httpOnly cookie**; protected API routes and protected React routes
- Central error handling, `morgan` logging, `helmet`, CORS allow-list, login rate-limiting

## Prerequisites
Node.js 18+, and MongoDB (local or a free MongoDB Atlas cluster).

## Setup
```bash
# 1. API
cd server
cp .env.example .env        # then edit MONGO_URI and JWT_SECRET
npm install
npm run dev                 # http://localhost:5000

# 2. Client (new terminal)
cd client
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```
Generate a strong secret: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

## API reference
| Method | Endpoint | Auth | Description |
|-------|----------|------|-------------|
| POST | /api/auth/signup | – | Create account, sets cookie |
| POST | /api/auth/login | – | Log in, sets cookie |
| POST | /api/auth/logout | – | Clears cookie |
| GET | /api/auth/me | Yes | Current user |
| GET | /api/tasks | Yes | List (`?status=&priority=&search=&page=&limit=`) |
| GET | /api/tasks/:id | Yes | Single task |
| POST | /api/tasks | Yes | Create |
| PUT/PATCH | /api/tasks/:id | Yes | Update |
| DELETE | /api/tasks/:id | Yes | Delete |

A Postman collection is in `postman/TaskManager.postman_collection.json`
(run **Signup** or **Login** first; Postman keeps the auth cookie automatically).

## Environment variables
See `server/.env.example` and `client/.env.example`. Never commit real `.env` files.

## Security notes
See `SECURITY_NOTES.md`.
