# University of Ibadan — Athlete Repository 🏛️⚡

> **Elite Scholastic Athletics Management System**  
> A centralized digital ecosystem connecting the University of Ibadan Directorate of Sports, varsity coaches, and collegiate student-athletes.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

---

## 📖 Table of Contents
- [Project Overview](#-project-overview)
- [Design System & Aesthetics](#-design-system--aesthetics)
- [Key Features & Role Suites](#-key-features--role-suites)
  - [Public Showcase & Talent Discovery](#1-public-showcase--talent-discovery)
  - [Student Athlete Suite](#2-student-athlete-suite)
  - [Coach & Roster Suite](#3-coach--roster-suite)
  - [Sports Directorate Administration](#4-sports-directorate-administration)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Default Seed Credentials](#-default-seed-credentials)
- [API Endpoints Overview](#-api-endpoints-overview)
- [License](#-license)

---

## 🌟 Project Overview

The **University Athlete Repository** digitizes and elevates collegiate athletics operations for the **University of Ibadan**. It eliminates paper-based clearance forms, provides verifiable athlete dossiers, streamlines team roster approvals, and showcases athletic talent to national scouts, university alumni, and the academic community.

### Core Objectives:
* **Centralized Eligibility & Clearance**: Digital compliance workflows, medical waivers, and physical clearance questionnaires.
* **Varsity Roster Management**: One-click athlete approvals, division assignments, and team management.
* **Public Talent Discovery**: Verified public profiles highlighting academic achievements, tournament medals, and athletic metrics.
* **Institutional Governance**: Full audit logging, coach certification reviews, and role-based access control (RBAC).

---

## 🎨 Design System & Aesthetics

Inspired by the Google Stitch project **"UI Athlete Repository Main"** (*Elite Scholastic Athletics*), the platform incorporates a collegiate heritage aesthetic tailored to the University of Ibadan:

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Deep Navy (`--color-primary`)** | `#002147` | Institutional branding, headers, navigation rail, primary buttons |
| **Trophy Gold (`--color-secondary`)** | `#FFD700` | Accents, active route indicators, trophy icons, highlight CTAs |
| **UI Blue Tint (`--color-ui-blue-tint`)** | `#E4F1FF` | Banner covers, pill tags, subtle background gradients |
| **Verified Emerald (`--color-success`)** | `#10B981` | Approved athletes, cleared statuses, success notifications |
| **Clearance Amber (`--color-warning`)** | `#F59E0B` | Pending reviews, deadline countdowns, action required alerts |
| **Typography** | `Inter (300-800)` | Clean modern typography, `.label-caps` uppercase tracking |
| **Layouts** | Bento Grid & Rails | High-density information display, glassmorphism headers, tactile states |

---

## 🚀 Key Features & Role Suites

```mermaid
graph TD
    A[UI Athletics Platform] --> B[Public Portals]
    A --> C[Athlete Dashboard]
    A --> D[Coach Dashboard]
    A --> E[Admin Directorate]

    B --> B1[Landing Page Hero & Bento Grid]
    B --> B2[Public Athlete Directory & Filters]
    B --> B3[Athlete & Coach Profiles]

    C --> C1[Academic & Athletic Dossier]
    C --> C2[Compliance Clearance Forms]
    C --> C3[Varsity Teammates Roster]

    D --> D1[Roster Management & Approvals]
    D --> D2[Custom Form Builder]
    D --> D3[Submissions Table & CSV Export]
    D --> D4[Coaching Credentials & Philosophy]

    E --> E1[Directorate Overview & Analytics]
    E --> E2[Coach Verification Queue]
    E --> E3[User & Role Management]
    E --> E4[Sports Catalog & Audit Logs]
```

### 1. Public Showcase & Talent Discovery
* **Institutional Landing Page**: Search by name or matriculation number, quick varsity statistics ribbon (1,200+ Athletes, 18 Sport Divisions, 100% Verified Registry), and Bento "Browse by Sport" cards.
* **Public Athlete Directory**: Multi-filter toolbar (Search, Sport Division, Verification Status), Bento cards with header patterns, avatars, academic faculty/department tags, and direct profile links.
* **Public Athlete Profile**: Hero banner, verified badge, academic meta ribbon (Faculty, Department, Level, Class), assigned coaching staff contact CTA, achievements showcase, and social links.
* **Public Coach Dossier**: Institutional staff ID, assigned varsity division, coaching philosophy/bio, and direct contact channels.

### 2. Student Athlete Suite
* **Dashboard Overview**: Clearance status cards, assigned head coaches grid, and quick links.
* **Clearance & Forms**: Action Required clearances with deadline badges and submission history.
* **Teammates & Squad Directory**: High-density teammate roster table with division switcher tabs.
* **Profile & Dossier Editor**: Official headshot uploader, personal credentials, dynamic faculty/department cascaded dropdowns, and multi-sport tag selector.

### 3. Coach & Roster Suite
* **Directorate Dashboard**: Real-time squad roster count, pending registrations counter, and verification status.
* **Roster Management**: Searchable roster table with one-click inline varsity approval and dossier review.
* **Dynamic Form Builder**: Custom form creator supporting:
  * Short text, numeric fields, date pickers, dropdown selects, and required checkboxes.
  * Target audience configuration (*"All Sports I Manage"* vs *"Specific Sport"*, and specific athlete pickers).
  * Submission deadline scheduling and draft/publish controls.
* **Form Submissions & Dossiers**: Real-time submissions table with athlete search and 1-click **CSV Export**.
* **Coaching Profile Editor**: Maintain official staff ID, office location, bio, and contact channels.

### 4. Sports Directorate Administration
* **Analytics & Oversight**: System metrics covering registered athletes, verified coaches, active sport codes, and institutional compliance.
* **Coach Verification Queue**: Review and approve coach applications before they gain roster management privileges.
* **User & Role Management**: Searchable user registry with instant role switching (`athlete`, `coach`, `sports_admin`) and account status controls (`active`, `suspended`).
* **Sports Codes Catalog**: Manage varsity athletic codes (Football, Athletics, Basketball, etc.), assign head coaches, and manage sport descriptions.
* **System Audit Logging**: Track sensitive administrative events, clearances, and role updates.

---

## 🛠️ Tech Stack

### Frontend
* **Core**: React 18, TypeScript, Vite
* **Styling**: Tailwind CSS, CSS Custom Properties, Inter Typography
* **State & Routing**: Zustand (Auth store), React Router v7
* **Forms & Validation**: React Hook Form, Zod schema validation
* **Icons & UI**: Lucide React, Custom Bento Components

### Backend
* **Core**: NestJS 10, TypeScript, Node.js
* **Database & ORM**: PostgreSQL, TypeORM (Entities, Migrations, Subscriptions)
* **Authentication**: Passport.js, JWT (`@nestjs/jwt`), bcryptjs
* **Media Storage**: Cloudinary SDK (Direct image uploads & transformations)
* **Email & Notifications**: Resend API

---

## 💻 Getting Started

### Prerequisites
* **Node.js**: `v18.x` or higher
* **npm**: `v9.x` or higher
* **PostgreSQL**: `v14.x` or higher (running locally or in Docker)

---

### Backend Setup

1. **Navigate to the `backend` directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**  
   Create a `.env` file in `backend/` with the following variables:
   ```env
   # Application
   PORT=3000
   NODE_ENV=development

   # PostgreSQL Database
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASS=your_postgres_password
   DB_NAME=athlete_repository

   # JWT Authentication
   JWT_SECRET=ui_athletics_super_secret_jwt_key_2026
   JWT_EXPIRY=7d

   # Cloudinary Media Storage (Optional for local testing)
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret

   # Resend Email Service (Optional for local testing)
   RESEND_API_KEY=your_resend_api_key
   ```

4. **Initialize Database & Run Migrations:**
   ```bash
   # Run database migrations
   npm run migration:run

   # (Optional) Seed platform with sports, faculties, departments, and default admin
   npm run seed
   ```

5. **Start Backend in Development Mode:**
   ```bash
   npm run start:dev
   ```
   *The backend REST API will be available at `http://localhost:3000`.*

---

### Frontend Setup

1. **Navigate to the `frontend` directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Validate TypeScript & Build:**
   ```bash
   npm run build
   ```

4. **Start Development Server:**
   ```bash
   npm run dev
   ```
   *The frontend application will be running at `http://localhost:5173`.*

---

## 🔐 Default Seed Credentials

When the database seed is executed (`npm run seed`), the following default accounts are provisioned:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Sports Administrator** | `admin@university.edu.ng` | `Admin@1234` | Full system oversight, coach verification, user management, audit logs |
| **Varsity Coach** | `coach@university.edu.ng` | `Coach@1234` | Team roster approval, form creation, submission export |
| **Student Athlete** | `athlete@university.edu.ng` | `Athlete@1234` | Profile management, teammate viewing, clearance submissions |

> [!IMPORTANT]
> Change the default administrator and coach passwords immediately upon deployment in production.

---

## 📡 API Endpoints Overview

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Authenticate user & return JWT token | Public |
| `POST` | `/auth/register` | Register new Athlete or Coach | Public |
| `POST` | `/auth/forgot-password` | Request password reset email | Public |
| `POST` | `/auth/reset-password` | Reset password using reset token | Public |
| `GET` | `/athletes` | List all verified varsity athletes | Public |
| `GET` | `/athletes/:id` | Fetch athlete detailed dossier | Public |
| `PATCH` | `/athletes/:id` | Update athlete profile & sports | Athlete / Admin |
| `PATCH` | `/athletes/:id/approve` | Approve athlete into varsity roster | Coach / Admin |
| `GET` | `/coaches/:id` | Fetch public coach details | Public |
| `PATCH` | `/coaches/:id` | Update coach credentials & bio | Coach / Admin |
| `PATCH` | `/coaches/:id/verify` | Verify coach account | Sports Admin |
| `GET` | `/sports` | List all official university sporting codes | Public |
| `POST` | `/sports` | Create a new varsity sport code | Sports Admin |
| `GET` | `/forms` | List clearance forms assigned to athlete / created by coach | Auth |
| `POST` | `/forms` | Create a new registration / clearance form | Coach / Admin |
| `GET` | `/forms/:id/responses` | Fetch all athlete answers for a form | Coach / Admin |
| `POST` | `/forms/:id/submit` | Submit responses for a clearance form | Athlete |
| `GET` | `/admin/users` | List and search all platform users | Sports Admin |
| `PATCH` | `/admin/users/:id/role` | Update user access role | Sports Admin |
| `GET` | `/admin/audit-logs` | Retrieve platform audit history | Sports Admin |

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">
  <sub>Built with 💛 for the University of Ibadan Directorate of Sports.</sub>
</div>
