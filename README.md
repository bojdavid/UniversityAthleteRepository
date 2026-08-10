# Athlete Repository

## Project Overview
The **University Athlete Repository** is a centralized digital ecosystem designed to bridge the gap between university sports administration, coaches, and student-athletes. It serves as a single source of truth for sports programs, streamlining the recruitment, onboarding, and management processes. By digitizing paperwork, tracking athlete eligibility, and providing a public-facing directory to highlight university talent, the repository drastically reduces administrative overhead and fosters a more organized, efficient sports department.

## Table of Contents
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Default Admin Credentials](#default-admin-credentials)

## Key Features

The platform provides dedicated workflows and tools tailored for each specific user role within the university's sports ecosystem.

**🌟 For Athletes**
- **Rich Personal Profiles**: Maintain comprehensive profiles highlighting academic standing (faculty, department, matriculation number), physical metrics, and achievements.
- **Form Management**: Digitally fill out, track, and submit mandatory forms (e.g., medical clearances, consent forms, travel waivers) directly assigned by coaches.
- **Team Hub**: View current sports enrollments, team rosters, and interact with fellow athletes on the same team.

**📋 For Coaches**
- **Dynamic Form Builder**: Create highly customizable registration forms with various field types (text, date, file upload, dropdowns) and conditionally assign them to their athletes.
- **Roster Management**: Accept or reject athletes into their sports programs and maintain an up-to-date, structured roster of active team members.
- **Submission Tracking**: Review form submissions from athletes in real-time and easily track missing documentation.

**🛡️ For Sports Administrators**
- **System-wide Oversight**: Complete control over all user accounts, allowing for role assignment, account suspension, and verification.
- **Sports Cataloging**: Add, edit, and categorize official university sports and assign head coaches.
- **Audit & Review Logging**: Keep track of critical system actions to ensure accountability and data integrity.

**🌍 Public Directory**
- **Talent Discovery**: A public-facing module that allows visitors, students, and scouts to view the university's roster of coaches and athletes, promoting transparency and external opportunities.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Zustand, React Router, React Hook Form, and Zod.
- **Backend**: NestJS, TypeScript, TypeORM, PostgreSQL, Passport/JWT (Auth), Cloudinary (Image Uploads), Resend (Emails).

## Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (running locally or via Docker)

## Getting Started

### Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure your Environment Variables. Create a `.env` file in the `backend` directory and provide your PostgreSQL credentials and API keys:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASS=your_db_password
   DB_NAME=athlete_repository
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRY=7d
   PORT=3000
   
   # External APIs
   RESEND_API_KEY=your_resend_api_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

4. Create the database (`athlete_repository`) in your PostgreSQL instance.

5. Run migrations to set up the database schema:
   ```bash
   npm run migration:run
   ```

6. (Optional) Seed the database with initial data:
   ```bash
   npm run seed
   ```

7. Start the backend development server:
   ```bash
   npm run start:dev
   ```
   The backend should now be running at `http://localhost:3000`.

### Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend should now be running at `http://localhost:5173`.

## Default Admin Credentials

The system includes a default administrator account. You can use these credentials to log in at the `/login` route:

- **Email:** `admin@university.edu.ng`
- **Password:** `Admin@1234`

*Note: Please ensure you change this password after your first login.*
