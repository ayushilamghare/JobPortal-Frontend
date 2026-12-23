# JobPortal

A MERN job portal that lets employers post jobs and review applicants, and lets job seekers find jobs and track their applications in one place.

## Features
- Register and log in as a job seeker or employer (JWT, hashed passwords)
- Search jobs by title, company or location
- Employers: post and delete jobs, view applicants, shortlist or reject
- Seekers: apply once per job with a validated PDF resume and cover note, confirm before sending, and track status
- Employers can download applicant resumes for their own jobs
- Server-side validation, role checks and central error handling

## Technologies
MongoDB, Mongoose, Express 5, React 18, Node.js, Vite, Tailwind CSS 4

## Architecture
React (client) -> REST API (Express) -> MongoDB
- `server/src`: `models`, `routes`, `middleware`
- `client/src`: `pages`, `components`, `api.js`

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | Public |
| GET | /api/auth/me | Authenticated user |
| GET | /api/jobs?q= | Public |
| POST, DELETE | /api/jobs, /api/jobs/:id | Employer (own jobs) |
| POST | /api/jobs/:id/apply | Seeker |
| GET | /api/jobs/:id/applications | Employer (own jobs) |
| GET | /api/applications/:id/resume | Employer (own job) |
| GET | /api/applications/mine | Seeker |
| PATCH | /api/applications/:id | Employer (own jobs) |

## Setup and run
Needs Node.js 20+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env   # edit .env
    npm run dev

    cd client && npm install   # second terminal
    npm run dev                # open http://localhost:5173

The production frontend is configured to use the deployed API at
`https://jobportal-backend-mrx6.onrender.com`. The API base URL is read from
`VITE_API_URL` at build time; `.env.production` sets the default for production
builds. To point a deployed frontend at another API, set `VITE_API_URL` in the
frontend host's build environment.

For local development, the client uses Vite's `/api` proxy to reach
`http://localhost:5000`. If the local API uses another port, start the client
with `API_URL=http://localhost:5001 npm run dev`.

Resumes must be PDFs no larger than 5 MB. They are stored privately in
`server/uploads/resumes` and removed when their job is deleted.

## Test checklist (mark each after running it)
- [ ] Register both account types; duplicate email is rejected
- [ ] Wrong password shows an error
- [ ] Employer posts a job; it appears in search
- [ ] Seeker applies; applying twice is rejected
- [ ] Invalid/oversized resume is rejected; seeker reviews details before confirming
- [ ] Employer can download resumes only for their own job applicants
- [ ] Employer shortlists; seeker sees the new status
- [ ] Seeker token cannot post a job (403)
- [ ] Deleting a job removes its applications

## Known limitations
No pagination, job editing, password reset, rate limiting or automated tests. The token is kept in localStorage. The employer dashboard loads all jobs and filters them in the browser.

## Screenshots


## AI development experience (Code0)


| Task | What I asked Code0 | How it helped | What I verified | Outcome |
|---|---|---|---|---|
| | | | | |
