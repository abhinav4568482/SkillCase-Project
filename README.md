# SkillsAura
**Learn Smarter. Grow Faster.**

SkillsAura is a full-stack short-form learning platform built with React + Vite, Redux Toolkit, Express, and PostgreSQL. It supports JWT authentication, protected routes, video playback, likes, comments, bookmarks, and Neon-ready database connectivity.

> SkillsAura (A SkillCase Assessment Project)

## Features

- Authentication: register, login, logout, JWT persistence
- Protected frontend routes and backend route guards
- Video feed with metadata and playback support
- Static video delivery from `backend/uploads`
- Likes, comments, and bookmarks
- Redux Toolkit state management and API integration
- Error handling and loading states
- PostgreSQL queries with parameterized statements
- Health endpoints for readiness checks

## Repository Contents

- `frontend/`
  - React + Vite UI
  - `src/` components, pages, API layer, Redux
  - `vite.config.js`
  - `.env.example`
- `backend/`
  - Express API server
  - `src/` config, routes, controllers, services, middlewares
  - `schema.sql`
  - `.env.example`
- `uploads/`
  - `video1.mp4`
  - `video2.mp4`
  - `video3.mp4`

## Deployment Readiness

- Frontend:
  - Build: `npm run build`
  - Publish directory: `dist`
- Backend:
  - Start: `npm start`
  - Server listens on `PORT` (default `4000`)
- Database:
  - `DATABASE_URL` loaded from environment
  - `PG_SSL=true` for Neon
- Environment:
  - `backend/.env.example`
  - `frontend/.env.example`

## Backend env template

```env
PORT=4000
DATABASE_URL=YOUR_DATABASE_URL
JWT_SECRET=YOUR_JWT_SECRET
PG_SSL=true
FRONTEND_URL=YOUR_FRONTEND_URL
```

## Frontend env template

```env
VITE_API_BASE_URL=YOUR_BACKEND_URL/api
```

## Health endpoints

- `GET /health`
- `GET /db-health`
- `/uploads/video1.mp4`
- `/uploads/video2.mp4`
- `/uploads/video3.mp4`

## Deployment checklist

- [ ] Use secure `JWT_SECRET`
- [ ] Use production `DATABASE_URL`
- [ ] Keep `.env` files out of Git
- [ ] Confirm backend health endpoints
- [ ] Confirm video asset URLs
- [ ] Verify frontend build succeeds

## Git commands

```bash
git status
git add .
git commit -m "Final SkillCase Assessment Submission - SkillsAura"
git remote add origin https://github.com/abhinav4568482/SkillCase-Project.git
git branch -M main
git push -u origin main
```

If remote already exists:

```bash
git remote set-url origin https://github.com/abhinav4568482/SkillCase-Project.git
git branch -M main
git push -u origin main
```

## Notes

- The current workspace does not contain a local `.git` folder, so Git operations must be run from the actual repository root.
- Sensitive files such as `backend/.env` and `frontend/.env` exist locally and must not be committed.
