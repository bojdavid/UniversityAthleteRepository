# Athlete Repository — Backend API 🏛️⚡

> **High-Performance RESTful API for Varsity Athletic Operations**  
> Built with NestJS 11, TypeScript, TypeORM, and PostgreSQL for the University of Ibadan Directorate of Sports.  
> **Live Web App**: [https://university-athlete-repository.vercel.app](https://university-athlete-repository.vercel.app)

---

## 1. Overview & Architecture

The backend delivers a centralized data and governance layer for collegiate athletes, varsity coaches, team captains, and sports administrators. It operates on a robust three-tier architecture:

$$\text{HTTP Request} \longrightarrow \text{Controller} \longrightarrow \text{Domain Service(s)} \longrightarrow \text{Repository} \longrightarrow \text{PostgreSQL}$$

### Architectural Highlights:
* **Stateless Authentication & RBAC**: JWT bearer token authentication with fine-grained role guards (`sports_admin`, `coach`, `captain`, `athlete`).
* **Feature-Based Modular Structure**: High domain cohesion with distinct modules for every business capability.
* **Service Decomposition (< 200 Lines)**: Complex domains are broken down into focused sub-services with single responsibilities.
* **Centralized Domain Authorization**: `SportAccessService` provides unified sport-scoping checks across coaches, captains, and athletes.
* **Audit & Historical Integrity**: Soft deletion, audit logs, and historical tracking for coaching tenures and captaincies.
* **OpenAPI & Postman Generation**: Built-in scripts to auto-generate OpenAPI 3.0 specs and importable Postman collections with automated test assertions.

---

## 2. Modules & External Packages Used

| Package / Module | Version | Purpose & Usage |
| :--- | :--- | :--- |
| **`@nestjs/core` & `@nestjs/common`** | `^11.0.1` | Core NestJS dependency injection container, HTTP pipeline, and lifecycle hooks. |
| **`@nestjs/platform-express`** | `^11.0.1` | Express HTTP adapter for request routing and multipart file uploads. |
| **`@nestjs/typeorm` & `typeorm`** | `^11.0.3` / `^0.3.20` | PostgreSQL Object-Relational Mapper (ORM), query builders, transactions, migrations, and relationships. |
| **`pg`** | `^8.22.0` | High-performance PostgreSQL client and connection pooling driver. |
| **`@nestjs/jwt` & `passport-jwt`** | `^11.0.2` / `^4.0.1` | JSON Web Token issuance, signing, validation, and Bearer token extraction strategy. |
| **`@nestjs/passport` & `passport`** | `^11.0.5` / `^0.7.0` | Authentication middleware framework and strategy orchestrator. |
| **`bcrypt`** | `^6.0.0` | Secure password hashing (10 salt rounds) for credential storage. |
| **`class-validator` & `class-transformer`**| `^0.15.1` / `^0.5.1` | Declarative DTO validation pipes with schema enforcement and payload transformation. |
| **`@nestjs/swagger`** | `^11.4.6` | OpenAPI 3.0 documentation generator and Swagger UI bootstrap. |
| **`cloudinary` & `streamifier`** | `^2.10.0` / `^0.1.1` | Cloud-based media storage and image stream uploads for official athlete and coach headshots. |
| **`resend`** | `^6.18.1` | Transactional email delivery service for password reset recovery workflows. |
| **`@nestjs/config`** | `^4.0.4` | Environment variable management and configuration validation. |
| **`openapi-to-postmanv2` & `yaml`** | `^6.3.2` / `^2.9.0` | Programmatic conversion of OpenAPI specs into importable Postman collections and YAML schemas. |

---

## 3. Directory Structure

```text
backend/
├── scripts/
│   ├── generate-openapi.ts        # Script to build openapi.json and openapi.yaml
│   └── generate-postman.ts        # Script to build Postman collection & environment
│
├── src/
│   ├── app.module.ts              # Root NestJS application module
│   ├── main.ts                    # Application entry point, Swagger bootstrap, validation pipe setup
│   │
│   ├── common/                    # Cross-cutting infrastructure & shared logic
│   │   ├── database/              # BaseRepository pattern & TypeORM transaction helpers
│   │   ├── decorators/            # @CurrentUser(), @Roles(), @Public()
│   │   ├── entities/              # BaseEntity, UserRole, AccountStatus, ReviewStatus
│   │   ├── exceptions/            # Custom domain exception filters
│   │   ├── guards/                # JwtAuthGuard, RolesGuard
│   │   └── utils/                 # PaginationDto, PaginatedResultDto
│   │
│   ├── auth/                      # Authentication, registration & password resets
│   │   ├── controllers/auth.controller.ts
│   │   ├── services/auth.service.ts
│   │   └── strategies/jwt.strategy.ts
│   │
│   ├── users/                     # User management & profile picture uploads
│   ├── sports/                    # Sports catalog & centralized SportAccessService
│   │
│   ├── athletes/                  # Athlete profiles, rosters & verification
│   │   ├── services/athletes.service.ts                # Profile queries & dossier mapping
│   │   ├── services/athlete-sports.service.ts          # Sport memberships & roster status
│   │   ├── services/athlete-registration.service.ts    # Self & legacy registration
│   │   └── services/verification.service.ts            # Academic verification & badges
│   │
│   ├── coaches/                   # Coach profiles, sport assignments & captaincies
│   │   ├── services/coaches.service.ts                 # Master profile & public directory
│   │   ├── services/coach-sports.service.ts            # Sport assignments & tenure history
│   │   └── services/coach-captains.service.ts          # Captain nominations & revocations
│   │
│   ├── competitions/              # Tournaments & Competition Management
│   │   ├── services/competitions.service.ts            # Master orchestrator & review queue
│   │   ├── services/competition-types.service.ts       # Standard types (NUGA, FISU, WAUG, etc.)
│   │   ├── services/competition-criteria.service.ts    # Tournament criteria catalog
│   │   └── services/competition-performance.service.ts # Podium analytics & performance grouping
│   │
│   ├── achievements/              # Medals, honors & awards verification
│   │   └── services/achievements.service.ts            # Medal logging & review verification
│   │
│   ├── registration-forms/        # Dynamic clearance form builder & responses
│   │   ├── services/registration-forms.service.ts      # Form templates & audience targeting
│   │   └── services/form-responses.service.ts          # Submissions, parsing & live CSV export
│   │
│   ├── faculties/                 # University faculties directory
│   ├── departments/               # Academic departments directory
│   ├── sports-administrators/     # Sports admin profiles
│   ├── documents/                 # Medical & academic clearance uploads
│   ├── cloudinary/                # Cloudinary image upload provider
│   ├── audit/                     # Administrative audit trail logging
│   ├── settings/                  # System configuration parameters
│   └── database/                  # TypeORM migrations and seeders
│       ├── migrations/
│       └── seeders/seed.ts
│
├── openapi.json                   # Auto-generated OpenAPI JSON specification
├── openapi.yaml                   # Auto-generated OpenAPI YAML specification
├── postman_collection.json        # Auto-generated Postman collection
├── postman_environment.json       # Auto-generated Postman environment variables
├── Dockerfile                     # Multi-stage production container build
└── tsconfig.json                  # TypeScript compiler options
```

---

## 4. Environment Configuration

Create a `.env` file in the `backend/` root directory (see `.env.example`):

```env
# Server Port & Environment
PORT=3000
NODE_ENV=development

# PostgreSQL Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=your_postgres_password
DB_NAME=athlete_repository

# JWT Authentication
JWT_SECRET=ui_athletics_super_secret_jwt_key_2026
JWT_EXPIRY=7d

# Cloudinary Storage (For official profile photo uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Resend Email (For password reset workflows)
RESEND_API_KEY=your_resend_api_key
```

---

## 5. How to Run

### Installation
```bash
cd backend
npm install
```

### Database Initialization & Seeding
```bash
# 1. Execute database migrations
npm run migration:run

# 2. Seed database with reference sports, faculties, departments, and default admin
npm run seed
```

### Running the Application
```bash
# Development mode with hot-reload (recommended)
npm run start:dev

# Production build & start
npm run build
npm run start:prod
```

### Running Tests
```bash
# Unit tests
npm test

# Test coverage
npm run test:cov

# End-to-end (E2E) tests
npm run test:e2e
```

### Generating API Documentation & Postman Artifacts
```bash
# 1. Extract OpenAPI specs
npm run openapi:generate

# 2. Generate Postman collection & environment
npm run postman:generate
```

---

## 6. Default Seed Credentials

When the database seeder is executed (`npm run seed`), the following test accounts are provisioned:

| Role | Email | Password | Scope / Permissions |
| :--- | :--- | :--- | :--- |
| **Sports Administrator** | `admin@university.edu.ng` | `Admin@1234` | System-wide oversight, coach verification, user management, audit logs |
| **Varsity Coach** | `coach@university.edu.ng` | `Coach@1234` | Roster approval, tournament criteria management, captaincy, clearance forms |
| **Student Athlete** | `athlete@university.edu.ng` | `Athlete@1234` | Profile management, competition logging, medal recording, clearance forms |

---

## 7. Interactive API Documentation

Once the server is running, explore the complete interactive Swagger UI documentation at:
* **Local**: `http://localhost:3000/api-docs`
* **OpenAPI 3.0 Specs**: [openapi.json](./openapi.json) | [openapi.yaml](./openapi.yaml)
* **Postman Collection**: [postman_collection.json](./postman_collection.json)
