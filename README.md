# Full-Stack Internship Progress

This repository contains the projects and exercises completed during the full-stack web development internship.

---

## Day 1: HTML, CSS & JavaScript Fundamentals
- Built static web pages (`index.html`, `landing.html`) styled with CSS (`style.css`, `landing.css`).
- Added client-side interactivity using vanilla JavaScript (`script.js`, `main.js`, `landing.js`).

## Day 2: React & Vite Frontend Development
- **`my-app/`**: Built a React + Vite application featuring:
  - Reusable UI components (`Navbar`, `Sidebar`, `Profile`, `Taskcard`, `FormComponent`, `Counter`, `Button`, `productCard`, `Usercontext`).
  - Multiple pages including `Home`, `Login`, `Dashboard`, `Admin`, `Attendance`, `Marks`, `Profilesection`, and `CallAPI`.
- **`task-workspace/`**: Created a secondary React + Vite workspace with `Layout` and pages for `Home`, `Students`, and `Tasks`.

## Day 3: Node.js, Express, Middleware & Security Basics
- Set up Express servers (`Server.js`, `index.js`) with routing (`collegeRoutes.js`) and schema definitions (`Collegeschema.js`).
- Implemented custom middleware:
  - Role-based access control (`middleware/checkRole.js`)
  - Request logging (`middleware/logger.js`)
  - File upload handling (`middleware/Upload.js`)
- Practiced authentication & security concepts with `bcrypt-demo.js` (password hashing) and `jwt-demo.js` (JSON Web Tokens).

## Day 4: Authentication, Role-Based Access & AI Integration
- Structured a modular Express backend (`server.js`) with database configuration (`config/DB.js`) and Gemini AI configuration (`config/jemini.js`).
- Implemented authentication controllers (`Authcontroller.js`), user models (`user.js`), and routes (`authroutes.js`, `userroutes.js`).
- Added middleware for JWT authentication (`authmiddleware.js`), role authorization (`rolemiddleware.js`), and AI rate limiting (`aiLimiter.js`).

## Day 5: User Backend with Cloudinary & File Uploads
- **`UserBackend Folder/backend/`**: Built a complete backend service (`server.js`) with:
  - User model (`models/userModel.js`) and user routes (`routes/userRoutes.js`).
  - Cloudinary integration (`config/cloudinary.js`) for media/file storage.
  - Middleware for file uploads (`middleware/upload.js`), role checking (`middleware/checkRole.js`), and logging (`middleware/logger.js`).

## Day 11: REST API Testing, Jest + Supertest & Security Audit
- **`DAY 11/backend/`**: Practiced ESM Jest unit and REST API endpoint testing:
  - Unit tests for ES Module helpers (`math.js`, `math.test.js`).
  - Built CRUD REST API endpoints (`GET`, `POST`, `PUT`, `DELETE`) in `Routes/collegeRoutes.js` with validation and ID lookup helpers, along with 7 automated HTTP integration tests in `Test/college.test.js`.
  - Route scaffolding in `Routes/studentRoutes.js` and `Routes/authRoutes.js`, plus Express server setup (`Server.js`) and `Test/student.test.js`.
- **`DAY 11/PulseWorks/`**: Completed API testing and security auditing on the PulseWorks full-stack workspace:
  - Installed `jest` and `supertest` and configured ESM Jest testing in `PulseWorks/backend/package.json`.
  - Created `PulseWorks/backend/tests/api.test.js` with 16 passing tests covering valid and invalid requests for:
    - **Register API** (`POST /api/auth/register`)
    - **Login API** (`POST /api/auth/login`)
    - **Dashboard API** (`GET /api/tasks/stats`)
    - **Activity / Analytics Feed API** (`GET /api/tasks/activity`)
  - Ran `npm audit` and `npm audit fix` in `PulseWorks/backend/`: identified `minimatch` (`7.0.0 - 11.0.7`) and `glob` (`<=14.0.5`) moderate severity vulnerabilities in dev dependencies (`nodemon` and `jest`), applied non-breaking updates via `npm audit fix`, and verified `0` vulnerabilities in production dependencies via `npm audit --omit=dev`.
