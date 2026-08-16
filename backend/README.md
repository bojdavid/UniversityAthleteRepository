# Athlete Repository — Backend API 🏛️⚡

> **High-Performance RESTful API for Varsity Athletic Operations**  
> Built with NestJS, TypeScript, TypeORM, and PostgreSQL for the University of Ibadan Directorate of Sports.

---

## 1. Overview & Architecture

The backend delivers a centralized data and governance layer for collegiate athletes, varsity coaches, team captains, and sports administrators. It operates on a robust three-tier architecture:

$$\text{HTTP Request} \longrightarrow \text{Controller} \longrightarrow \text{Domain Service(s)} \longrightarrow \text{Repository} \longrightarrow \text{PostgreSQL}$$

### Architectural Highlights:
* **Stateless Authentication & RBAC**: JWT bearer token authentication with fine-grained role guards (`sports_admin`, `coach`, `captain`, `athlete`).
* **Feature-Based Modular Structure**: High domain cohesion with distinct folders for all features.
* **Service Decomposition (< 200 Lines)**: Complex services are broken into cohesive sub-services with single responsibilities.
* **Centralized Domain Authorization**: `SportAccessService` provides unified sport-scoping checks across coaches, captains, and athletes.
* **Audit & Historical Integrity**: Soft deletion, audit logs, and historical tables for coaching tenures and captaincies.

---

## 2. External Packages & Dependencies

| Package / Module | Purpose |
| :--- | :--- |
| **`@nestjs/core` & `@nestjs/common`** | Core NestJS dependency injection container, lifecycle hooks, and HTTP framework. |
| **`@nestjs/platform-express`** | Express HTTP adapter for request routing and multipart file uploads. |
| **`@nestjs/typeorm` & `typeorm`** | PostgreSQL Object-Relational Mapper (ORM), query builders, transactions, and migration runner. |
| **`@nestjs/jwt` & `passport-jwt`** | JSON Web Token issuance, signing, validation, and Bearer extraction. |
| **`@nestjs/passport` & `passport`** | Authentication middleware framework and strategy orchestrator. |
| **`bcrypt`** | Password hashing (salt rounds: 10) for secure credential storage. |
| **`class-validator` & `class-transformer`** | Declarative DTO validation pipes with schema enforcement and payload transformation. |
| **`@nestjs/swagger` & `swagger-ui-express`**| OpenAPI 3.0 interactive documentation generator and Swagger UI. |
| **`openapi-to-postmanv2` & `yaml`** | Programmatic conversion of OpenAPI specs into importable Postman collections and YAML schemas. |
| **`cloudinary`** | Cloud-based media storage and image optimization for athlete and coach profile photos. |
| **`@nestjs/config`** | Environment variable management and configuration validation. |

---

## 3. Directory Structure & Feature Modules

```text
backend/
├── scripts/
│   ├── generate-openapi.ts        # Script to build openapi.json and openapi.yaml
│   └── generate-postman.ts        # Script to build Postman collection & environment
│
├── src/
│   ├── app.module.ts              # Root NestJS application module
│   ├── main.ts                    # Entry point, Swagger bootstrap, validation pipe setup
│   │
│   ├── common/                    # Cross-cutting infrastructure & shared logic
│   │   ├── database/              # BaseRepository pattern & TypeORM transaction helpers
│   │   ├── decorators/            # @CurrentUser(), @Roles(), @Public()
│   │   ├── entities/              # BaseEntity, UserRole, AccountStatus, ReviewStatus
│   │   ├── exceptions/            # Custom domain exception filters
│   │   ├── guards/                # JwtAuthGuard, RolesGuard
│   │   └── utils/                 # PaginationDto, PaginatedResultDto
│   │
│   ├── auth/                      # Authentication & session recovery
│   │   ├── controllers/auth.controller.ts
│   │   ├── services/auth.service.ts
│   │   └── strategies/jwt.strategy.ts
│   │
│   ├── sports/                    # Sports catalog & access scoping
│   │   ├── services/sports.service.ts
│   │   └── services/sport-access.service.ts   # Centralized sport & role scoping
│   │
│   ├── competitions/              # Competition & Tournament Management
│   │   ├── services/competitions.service.ts            # Master orchestrator & review queue
│   │   ├── services/competition-types.service.ts       # Standard types (NUGA, FISU, WAUG, etc.)
│   │   ├── services/competition-criteria.service.ts    # Tournament criteria catalog
│   │   └── services/competition-performance.service.ts # Podium analytics & stats groupings
│   │
│   ├── achievements/              # Medals, Honors & Awards
│   │   └── services/achievements.service.ts            # Medal logging & review verification
│   │
│   ├── coaches/                   # Coach Profiles & Captaincy
│   │   ├── services/coaches.service.ts                 # Master profile & public directory
│   │   ├── services/coach-sports.service.ts            # Sport assignments & tenure history
│   │   └── services/coach-captains.service.ts          # Captain nominations & revocations
│   │
│   ├── athletes/                  # Athlete Profiles & Rosters
│   │   ├── services/athletes.service.ts                # Profile queries & dossier mapping
│   │   ├── services/athlete-sports.service.ts          # Sport memberships & roster status
│   │   ├── services/athlete-registration.service.ts    # Self & legacy registration
│   │   └── services/verification.service.ts            # Academic verification & badges
│   │
│   ├── registration-forms/        # Dynamic Clearance Forms
│   │   ├── services/registration-forms.service.ts      # Form templates & audience targeting
│   │   └── services/form-responses.service.ts          # Submissions, parsing & CSV export
│   │
│   ├── users/                     # User management & profile pictures
│   ├── documents/                 # Medical & academic clearance uploads
│   ├── faculties/                 # University faculties directory
│   ├── departments/               # University academic departments
│   ├── sports-administrators/     # Sports admin profiles
│   ├── audit/                     # Administrative audit trail logging
│   └── settings/                  # System configuration parameters
│
├── openapi.json                   # Auto-generated OpenAPI JSON specification
├── openapi.yaml                   # Auto-generated OpenAPI YAML specification
├── postman_collection.json        # Auto-generated Postman collection
└── postman_environment.json       # Auto-generated Postman environment variables
```

---

## 4. Environment Configuration

Create a `.env` file in the `backend/` root directory:

```env
# Application Port & Environment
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

# Cloudinary Storage (Optional for local photo uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Resend Email (Optional for password resets)
RESEND_API_KEY=your_resend_api_key
```

---

## 5. How to Run

### Installation
```bash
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

# Production build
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

| Role | Email | Password |
| :--- | :--- | :--- |
| **Sports Administrator** | `admin@university.edu.ng` | `Admin@1234` |
| **Varsity Coach** | `coach@university.edu.ng` | `Coach@1234` |
| **Student Athlete** | `athlete@university.edu.ng` | `Athlete@1234` |

---

## 7. Interactive API Documentation

Once the server is running (`http://localhost:3000`), access the interactive Swagger UI at:
👉 **`http://localhost:3000/api`**
