# University of Ibadan — Athlete Repository 🏛️⚡

> **Elite Scholastic Athletics Management System**  
> A centralized digital ecosystem connecting the University of Ibadan Directorate of Sports, varsity coaches, team captains, collegiate student-athletes, and public talent scouts.

[![Live Web Application](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://university-athlete-repository.vercel.app)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS_11-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0-6BA539?style=for-the-badge&logo=openapi-initiative&logoColor=white)](https://swagger.io/)
[![Postman](https://img.shields.io/badge/Postman-Collection-FF6C37?style=for-the-badge&logo=postman&logoColor=white)](https://www.postman.com/)

---

## 🌐 Live Deployment

* 🚀 **Web Application (Frontend)**: [https://university-athlete-repository.vercel.app](https://university-athlete-repository.vercel.app)
* 📡 **REST API (Backend)**: [https://university-athlete-repository.onrender.com](https://university-athlete-repository.onrender.com)
* 📑 **Interactive API Docs (Swagger)**: [https://university-athlete-repository.onrender.com/api/docs](https://university-athlete-repository.onrender.com/api/docs)

---

## 📖 Table of Contents
- [Project Overview](#-project-overview)
- [Design System & Aesthetics](#-design-system--aesthetics)
- [Key Features Implemented](#-key-features-implemented)
  - [1. Public Showcase & Talent Discovery](#1-public-showcase--talent-discovery)
  - [2. Student Athlete Suite](#2-student-athlete-suite)
  - [3. Competition & Achievement Engine](#3-competition--achievement-engine)
  - [4. Coach & Captain Suite](#4-coach--captain-suite)
  - [5. Sports Directorate Administration](#5-sports-directorate-administration)
- [Architecture & Code Organization](#-architecture--code-organization)
  - [NestJS Backend Architecture](#nestjs-backend-architecture)
  - [React Frontend Architecture](#react-frontend-architecture)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Documentation & Postman Generation](#-api-documentation--postman-generation)
- [Default Seed Credentials](#-default-seed-credentials)
- [API Endpoints Overview](#-api-endpoints-overview)
- [License](#-license)

---

## 🌟 Project Overview

The **University Athlete Repository** digitizes and elevates collegiate athletics operations for the **University of Ibadan**. It eliminates paper-based clearance workflows, provides verifiable athlete dossiers, streamlines squad roster approvals, tracks tournament performance across national/international competitions (NUGA, FISU, WAUG, etc.), and showcases athletic talent to national scouts, university alumni, and the academic community.

### Core Objectives:
* **Centralized Eligibility & Clearance**: Digital compliance workflows, medical waivers, and physical clearance questionnaires.
* **Competition & Tournament Tracking**: Dynamic tournament criteria catalog managed by coaches, athlete participation logging, and multi-dimensional performance statistics (podium rates, medal counts, event histories).
* **Achievement & Medal Governance**: Official verification workflows for medals, MVP honors, and individual distinctions.
* **Varsity Roster & Captaincy Management**: One-click athlete approvals, sport division assignments, and captain nominations.
* **Public Talent Discovery**: Verified public athlete profiles highlighting academic standing, tournament medals, and athletic metrics.
* **Institutional Governance**: Full audit logging, coach certification reviews, and fine-grained role-based access control (RBAC).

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
| **Feedback** | Sonner Toasts | Zero disruptive `window.alert()` modals; contextual, color-coded notifications |

---

## 🚀 Key Features Implemented

```mermaid
graph TD
    A[UI Athletics Platform] --> B[Public Portals]
    A --> C[Athlete Suite]
    A --> D[Competition & Achievement Engine]
    A --> E[Coach & Captain Suite]
    A --> F[Admin Directorate]

    B --> B1[Landing Page & Bento Grid]
    B --> B2[Public Athlete Directory & Filters]
    B --> B3[Athlete & Coach Dossiers]

    C --> C1[Academic & Athletic Dossier]
    C --> C2[Compliance Clearance Forms]
    C --> C3[Varsity Teammates Roster]

    D --> D1[Tournament Criteria Catalog]
    D --> D2[Participation & Medal Logging]
    D --> D3[Review & Approval Queue]
    D --> D4[Performance & Podium Analytics]

    E --> E1[Roster Management & Approvals]
    E --> E2[Team Captaincy Nominations]
    E --> E3[Custom Clearance Form Builder]
    E --> E4[Submissions & CSV Export]

    F --> F1[Directorate Overview & Metrics]
    F --> F2[Coach Verification Queue]
    F --> F3[User & Role Management]
    F --> F4[Sports Catalog & Audit Logs]
```

### 1. Public Showcase & Talent Discovery
* **Institutional Landing Page**: Search by athlete name or matriculation number, live varsity statistics ribbon, and Bento "Browse by Sport" cards.
* **Public Athlete Directory**: Multi-filter toolbar (Search, Sport Division, Verification Status), Bento cards with header patterns, avatars, academic faculty/department tags, and direct profile links.
* **Public Athlete Profile**: Hero banner, verified badge, academic meta ribbon (Faculty, Department, Level), assigned coaching staff contact CTA, achievements showcase, competition history, and social links.
* **Public Coach Dossier**: Institutional staff ID, assigned varsity division, coaching philosophy/bio, and direct contact channels.

### 2. Student Athlete Suite
* **Dashboard Overview**: Clearance status cards, upcoming deadlines, assigned head coaches grid, and quick links.
* **Personal Dossier & Profile Editor**: Official headshot uploader via Cloudinary, personal credentials, cascaded faculty/department dropdowns, and multi-sport tag selector.
* **Clearance & Dynamic Forms**: Action Required clearances with deadline countdowns, submission history, and response updates.
* **Varsity Teammates Directory**: High-density teammate roster table with sport switcher tabs.

### 3. Competition & Achievement Engine
* **Predefined Competition Types**: Full support for **NUGA**, **FISU**, **WAUG**, **NATIONALS**, **INTERFACULTY**, **INTERHALL**, **BILATERALS**, and **OTHER**.
* **Tournament Criteria Catalog**: Coaches and Admins create and maintain competition criteria options (Competition Name, Sport, Date/Month/Year, Location, Level/Category, Result Options, Description) so athletes always select from accurate, up-to-date tournaments.
* **Athlete Participation Recording**: Athletes log their event participations (sport, tournament, event, result/position, score/time, level, evidence upload) with intuitive sport, date, and competition type filtering.
* **Medals & Honors Logging**: Athletes record official tournament achievements (Gold, Silver, Bronze, MVP, Best Offensive/Defensive Player, Certificate of Participation).
* **Review & Verification Queue**: Coaches, Captains, and Admins review submitted competitions and achievements with one-click approval, rejection, or feedback comments.
* **Performance Analytics**: Aggregated podium rates, gold/silver/bronze medal summaries, yearly breakdown, and competitive history graphs.

### 4. Coach & Captain Suite
* **Directorate Dashboard**: Real-time squad roster count, pending registrations counter, pending competition/achievement reviews, and verification status.
* **Roster Management**: Searchable roster table with one-click inline varsity approval and dossier inspection.
* **Team Captaincy Governance**: Coaches nominate and revoke sport captains who act as co-pilots with sport-scoped review permissions.
* **Dynamic Form Builder**: Custom form creator supporting:
  * Short text, numeric fields, date pickers, dropdown selects, and required checkboxes.
  * Target audience configuration (*"All Sports I Manage"*, *"Specific Sport"*, or specific individual athletes).
  * Submission deadline scheduling and draft/publish controls.
* **Form Submissions & CSV Export**: Real-time submissions table with athlete search and 1-click **CSV Export**.

### 5. Sports Directorate Administration
* **Analytics & Oversight**: System-wide metrics covering registered athletes, verified coaches, active sport codes, and institutional compliance.
* **Coach Verification Queue**: Review and approve coach credentials before granting roster management privileges.
* **Legacy Athlete Registration**: Bulk or individual administrative entry for verified varsity alumni and legacy athletes.
* **User & Role Management**: Searchable user registry with instant role switching (`athlete`, `coach`, `sports_admin`) and account status controls (`active`, `suspended`).
* **Sports Catalog**: Manage varsity athletic codes (Football, Athletics, Basketball, etc.), assign head coaches, and manage sport descriptions.
* **System Audit Logging**: Track administrative events, clearances, and role updates.

---

## 🏗️ Architecture & Code Organization

### NestJS Backend Architecture

The backend strictly preserves a clean, modular **feature-based structure** under `backend/src/` with clear layer boundaries and single-responsibility sub-services:

```text
backend/src/
├── auth/                       - Authentication, sessions, password reset, JWT strategy
├── sports/                     - Varsity sports, competition levels & SportAccessService
├── competitions/               - Competitions, criteria catalog, types & performance stats
│   ├── services/
│   │   ├── competitions.service.ts            - Orchestrator & participation logging
│   │   ├── competition-types.service.ts       - Standard competition types CRUD
│   │   ├── competition-criteria.service.ts    - Tournament criteria catalog management
│   │   └── competition-performance.service.ts - Athlete podium rates & performance groupings
│   └── competitions.module.ts
├── achievements/               - Athlete medals, honors, certificates & verification queue
├── coaches/                    - Coach profiles, sport assignments & captain management
│   ├── services/
│   │   ├── coaches.service.ts         - Profile manager & public directory
│   │   ├── coach-sports.service.ts    - Sport assignments & tenure history
│   │   └── coach-captains.service.ts  - Captain nominations & revocations
│   └── coaches.module.ts
├── athletes/                   - Athlete dossiers, registrations, rosters & verifications
│   ├── services/
│   │   ├── athletes.service.ts             - Profile queries & dossier mapping
│   │   ├── athlete-sports.service.ts       - Sport membership & roster status
│   │   ├── athlete-registration.service.ts - Self and legacy registration workflows
│   │   └── verification.service.ts         - Academic verification & badges
│   └── athletes.module.ts
├── registration-forms/         - Dynamic clearance form builder, targeting & responses
│   ├── services/
│   │   ├── registration-forms.service.ts - Form templates & targeting
│   │   └── form-responses.service.ts     - Athlete submissions & CSV export
│   └── registration-forms.module.ts
├── users/                      - Accounts & authentication status management
├── sports-administrators/      - Administrative staff profiles
├── documents/                  - Dossier attachments & Cloudinary media integration
├── faculties/                  - University faculties & academic divisions
├── departments/                - Academic departments
├── audit/                      - System audit logs
├── settings/                   - System configurations
└── common/                     - Guards, decorators (@CurrentUser, @Roles), repositories & DTOs
```

### React Frontend Architecture

The frontend follows a modern, scalable structure with **domain-grouped custom hooks** under `src/lib/hooks/` and UI component separation:

```text
frontend/src/
├── App.tsx                     - Root router, Sonner <Toaster />, and role-based redirector
├── lib/
│   ├── api/                    - Axios HTTP services mapped to backend endpoints
│   ├── components/             - Domain-specific and shared UI components
│   │   ├── shared/             - UI Kit (Button, Card, Input, Select, Table, Badge, ProfileImageUpload, etc.)
│   │   ├── auth/               - LoginForm, AthleteRegistrationForm, CoachRegistrationForm, etc.
│   │   ├── athlete/            - AthleteProfileForm, AthleteCompetitionsTable, AthleteAchievementsTable, etc.
│   │   ├── coach/              - AthleteRosterTable, CoachReviewModal, CoachCriteriaModal, FormResponsesTable, etc.
│   │   ├── admin/              - AdminPendingCoaches, AdminUserTable, AdminSportsList, etc.
│   │   └── public/             - PublicAthleteHero, PublicCoachHero, PublicAthleteDetails, etc.
│   ├── hooks/                  - Modular custom hooks grouped by feature domain
│   │   ├── auth/               - useLogin, useRegistration
│   │   ├── athletes/           - useAthleteProfileEdit, useAthleteForm, useAthleteForms
│   │   ├── coach/              - useCoachAthleteProfile, useCoachForm, useCoachRoster
│   │   ├── competitions/       - useAthleteRecordCompetition, useAthleteSubmitAchievement, useCoachCriteriaCatalog, useCoachReviewQueue, useCoachDirectLog
│   │   └── admin/              - useAdminSportsManagement, useAdminUserManagement
│   ├── layout/                 - Main layout, navbar, sidebar navigation rail
│   └── stores/                 - Zustand auth & persistent session store
└── pages/                      - Pure page composition (Public, Auth, Athlete, Coach, Admin)
```

---

## 🛠️ Tech Stack

### Frontend
* **Core**: React 19, TypeScript, Vite
* **Styling**: Tailwind CSS v4, CSS Custom Properties, Inter Typography
* **Notifications**: Sonner (Rich Toast system)
* **State & Routing**: Zustand (Persistent auth store), React Router v7
* **Forms & Validation**: React Hook Form, Zod schema validation
* **Icons & UI**: Lucide React, Custom Bento Components

### Backend
* **Core**: NestJS 11, TypeScript, Node.js
* **Database & ORM**: PostgreSQL, TypeORM (Entities, Migrations, Subscriptions)
* **Authentication**: Passport.js, JWT (`@nestjs/jwt`), bcrypt
* **Media Storage**: Cloudinary SDK (Direct image uploads & stream processing)
* **Transactional Email**: Resend SDK
* **API Documentation**: NestJS Swagger / OpenAPI 3.0, openapi-to-postmanv2

---

## 💻 Getting Started

### Prerequisites
* **Node.js**: `v18.x` or higher
* **npm**: `v9.x` or higher
* **PostgreSQL**: `v14.x` or higher (running locally or via Docker)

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
   Create a `.env` file in `backend/`:
   ```env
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

   # Cloudinary Media Storage
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret

   # Resend Email Service
   RESEND_API_KEY=your_resend_api_key
   ```

4. **Initialize Database & Run Migrations:**
   ```bash
   # Run database migrations
   npm run migration:run

   # Seed platform with sports, faculties, departments, and default accounts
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

3. **Configure Environment Variables:**  
   Create a `.env` file in `frontend/`:
   ```env
   VITE_API_URL=http://localhost:3000
   ```

4. **Start Development Server:**
   ```bash
   npm run dev
   ```
   *The frontend application will be running at `http://localhost:5173`.*

5. **Production Build:**
   ```bash
   npm run build
   ```

---

## 📄 API Documentation & Postman Generation

The backend includes built-in scripts to automatically generate OpenAPI 3.0 specs and a ready-to-import Postman Collection:

```bash
cd backend

# 1. Generate OpenAPI JSON and YAML specifications
npm run openapi:generate

# 2. Generate Postman Collection & Environment
npm run postman:generate
```

### Generated Artifacts:
* **OpenAPI 3.0**: [backend/openapi.json](backend/openapi.json) & [backend/openapi.yaml](backend/openapi.yaml)
* **Postman Collection**: [backend/postman_collection.json](backend/postman_collection.json)
* **Postman Environment**: [backend/postman_environment.json](backend/postman_environment.json)

---

## 🔐 Default Seed Credentials

When the database seeder is executed (`npm run seed`), the following default accounts are provisioned:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Sports Administrator** | `admin@university.edu.ng` | `Admin@1234` | System-wide oversight, coach verification, user management, tournament cataloging, audit logs |
| **Varsity Coach** | `coach@university.edu.ng` | `Coach@1234` | Team roster approval, tournament criteria management, captaincy assignment, clearance form creation, medal review |
| **Student Athlete** | `athlete@university.edu.ng` | `Athlete@1234` | Profile management, competition logging, medal recording, teammate viewing, clearance submissions |

---

## 📡 API Endpoints Overview (68 Operations)

### Authentication & Users
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Authenticate user & return JWT token | Public |
| `POST` | `/auth/register/coach` | Self-register as a coach | Public |
| `POST` | `/auth/register/athlete` | Self-register as an athlete | Public |
| `POST` | `/auth/forgot-password` | Request password reset token | Public |
| `POST` | `/auth/reset-password` | Reset password using token | Public |
| `GET` | `/auth/me` | Get currently authenticated user details | Authenticated |
| `POST` | `/users/admin` | Create a new administrator | Sports Admin |
| `POST` | `/users/me/profile-image` | Upload user profile photo | Authenticated |

### Competitions & Tournaments
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/competitions/types` | List standard competition types (NUGA, FISU, etc.) | Public |
| `GET` | `/competitions/criteria` | List active competition criteria filtered by sport/type | Public |
| `POST` | `/competitions/criteria` | Create a competition criteria option | Coach / Admin |
| `PATCH` | `/competitions/criteria/:id` | Update competition criteria | Coach / Admin |
| `DELETE`| `/competitions/criteria/:id` | Delete competition criteria | Coach / Admin |
| `POST` | `/competitions` | Record competition participation | Athlete / Coach / Admin |
| `GET` | `/competitions` | List competitions with filters (sport, status, year) | Authenticated |
| `GET` | `/competitions/pending` | Review queue of pending competitions | Coach / Captain / Admin |
| `PATCH` | `/competitions/:id/review` | Approve, reject, or return record with comments | Coach / Captain / Admin |
| `GET` | `/competitions/performance/athlete/:id` | Multi-dimensional performance analytics | Authenticated |

### Achievements & Medals
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/achievements/types` | List standard achievement types (Medals, MVP, etc.) | Public |
| `POST` | `/achievements` | Record a new tournament achievement | Athlete / Coach / Admin |
| `GET` | `/achievements` | List achievements with filters | Authenticated |
| `GET` | `/achievements/pending` | Review queue of pending achievements | Coach / Captain / Admin |
| `PATCH` | `/achievements/:id/review` | Approve, reject, or return achievement | Coach / Captain / Admin |

### Athletes & Coaches
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/athletes` | List all verified varsity athletes | Public |
| `GET` | `/athletes/:id/public` | Fetch public athlete dossier | Public |
| `GET` | `/athletes/:id` | Fetch full athlete dossier | Authenticated |
| `PATCH` | `/athletes/:id` | Update athlete profile & sports | Athlete / Admin |
| `PATCH` | `/athletes/:id/approve` | Approve athlete into varsity roster | Coach / Captain |
| `GET` | `/coaches` | List all public coaches | Public |
| `GET` | `/coaches/:id` | Fetch public coach details | Public |
| `POST` | `/coaches/:coachId/captain/:athleteId/sport/:sportId` | Assign athlete as team captain | Coach |
| `DELETE`| `/coaches/:coachId/captain/:athleteId/sport/:sportId` | Revoke captaincy nomination | Coach |

### Clearance Forms & Sports
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/forms` | List clearance forms | Authenticated |
| `POST` | `/forms` | Create a new clearance form template | Coach / Captain |
| `POST` | `/forms/:id/submit` | Submit answers to a clearance form | Athlete |
| `GET` | `/forms/:id/export` | Export form responses to CSV | Coach / Captain |
| `GET` | `/sports` | List varsity sports catalog | Public |
| `POST` | `/sports` | Register a new sport code | Sports Admin |
| `GET` | `/faculties/with-departments`| List all faculties with cascaded departments | Public |

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">
  <sub>Built with 💛 for the University of Ibadan Directorate of Sports.</sub><br>
  <sub>Live Deployment: <a href="https://university-athlete-repository.vercel.app">university-athlete-repository.vercel.app</a></sub>
</div>
