# JobPortal

JobPortal is a full-stack recruitment platform that connects job seekers with employers. Job seekers can explore job openings, apply with their resumes, and track application status. Employers can post jobs, manage listings, and review applicants.

**Live Demo:** https://hyre-portal.netlify.app/

**Backend API:** https://jobportal-backend-mrx6.onrender.com

## Features

- Separate registration and login for employers and job seekers.
- Search jobs by title, company, and location.
- Employers can create, activate, deactivate, and delete their job listings.
- Job seekers can apply with a cover note and PDF resume (up to 5 MB).
- Employers can view applicants, download resumes, and update application status.
- Job seekers can track their applications.
- JWT authentication, password hashing, role-based access, and server-side validation.

## Tech Stack

- **Frontend:** React 18, React Router, Vite, Tailwind CSS 4
- **Backend:** Node.js, Express 5
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **File Uploads:** Multer

## Architecture

The application follows a frontend-backend architecture:

- **Frontend:** Handles the user interface and API requests.
- **Backend:** Manages authentication, jobs, applications, and business logic.
- **Database:** MongoDB stores user, job, and application data.
- **File Storage:** Uploaded resumes are stored privately on the server.

The frontend communicates with the backend through REST APIs. Vite handles API proxying during local development, while production uses the configured backend URL.

## Main API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Authenticated |
| GET | `/api/jobs?q=` | Public |
| POST / DELETE | `/api/jobs` and `/api/jobs/:id` | Employer |
| PATCH | `/api/jobs/:id/status` | Employer |
| POST | `/api/jobs/:id/apply` | Job Seeker |
| GET | `/api/jobs/:id/applications` | Employer |
| GET | `/api/applications/mine` | Job Seeker |
| GET | `/api/applications/:id/resume` | Employer |
| PATCH | `/api/applications/:id` | Employer |

## Getting Started

### Prerequisites

- Node.js 20 or later
- MongoDB local instance or MongoDB Atlas

### Backend Setup

```bash
npm install
cp .env.example .env
```

Configure your `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

```bash
npm install
npm run dev
```

Open the local URL provided by Vite, usually `http://localhost:5173`.

## Production Deployment

The frontend is deployed on Netlify and the backend on Render.

- **Frontend:** https://hyre-portal.netlify.app/
- **Backend:** https://jobportal-backend-mrx6.onrender.com

To use another backend, configure `VITE_API_URL` in the frontend environment.

Build the frontend:

```bash
npm run build
```

## Application Workflow

1. Register or log in as an employer.
2. Create and publish a job listing.
3. Log in as a job seeker and explore available jobs.
4. Apply with a cover note and PDF resume.
5. Employers review applications and update their status.
6. Job seekers track their application progress.

## AI-Assisted Development (Code0)

I used Code0 as a development assistant to understand the application structure, trace frontend-to-backend communication, and review authentication and database workflows.

It helped with:

- Understanding JWT authentication and role-based access.
- Tracing API requests, Express routes, and MongoDB models.
- Adding an employer-specific API endpoint to fetch applicants.
- Configuring local and production API connections.

**What I verified:**

- Reviewed API routes, authentication middleware, and database models.
- Checked backend syntax using `node --check`.
- Verified the deployed API returned HTTP 200.
- Successfully generated the production frontend build.

## Known Limitations

- No pagination or job editing.
- No password reset functionality.
- No rate limiting.
- No automated test suite.
- Authentication tokens are stored in browser local storage.