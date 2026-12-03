# 5-Day Internship Progress

This repository contains the projects and exercises completed during a 5-day full-stack web development internship.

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
