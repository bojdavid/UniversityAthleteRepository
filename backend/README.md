# Athlete Repository Backend

This repository contains the backend service for the University Athlete Repository. 

## 1. Project Overview

The backend application provides a centralized management system for university athletes, coaches, and sports administrators. Its main purpose is to maintain a verifiable, historical record of athletes' profiles, sports assignments, captaincy roles, and verified documents.

The backend uses a standard three-tier architecture (Controller-Service-Repository) built on top of NestJS, communicating with a PostgreSQL relational database. It relies on a strong relational data model to maintain historical integrity (e.g., maintaining records of past coaches and captaincies) and uses JWT-based stateless authentication with Role-Based Access Control (RBAC).

The major modules implemented include:
- **Users**: Core user management and roles.
- **Athletes**: Athlete profile management, multi-sport assignments, and captaincy history.
- **Coaches**: Coach profiles and sport assignments.
- **Sports Administrators**: Admin profiles and verification tracking.
- **Sports**: Reference data management for university sports.
- **Auth**: JWT generation, login, and registration.
- **Documents**: Management of uploaded and verified documents.
- **Faculties/Departments**: Academic structure reference data.

## 2. Technology Stack

- **Node.js**: JavaScript runtime environment.
- **NestJS**: Server-side application framework.
- **TypeScript**: Strictly typed programming language.
- **PostgreSQL**: Relational database.
- **TypeORM**: Object-Relational Mapper (ORM).
- **Docker / Docker Compose**: Containerization for local development.
- **JWT (JSON Web Tokens)**: Stateless authentication.
- **Passport**: Authentication middleware.
- **Swagger/OpenAPI**: API documentation.
- **class-validator / class-transformer**: DTO validation and transformation.
- **bcrypt**: Password hashing.

## 3. Project Structure

The codebase is organized primarily by feature module within the `src/` directory.

```text
src/
├── app.module.ts             # Root module
├── main.ts                   # Application entry point
├── common/                   # Shared resources
│   ├── database/             # Base repository pattern
│   ├── decorators/           # Custom decorators (e.g., @CurrentUser, @Public, @Roles)
│   ├── entities/             # Base entity classes and shared enums
│   ├── exceptions/           # Custom domain exceptions
│   ├── guards/               # Auth guards (JwtAuthGuard, RolesGuard)
│   └── utils/                # Helper functions (e.g., pagination)
├── config/                   # Configuration utilities
├── database/                 
│   ├── migrations/           # TypeORM migration files
│   └── seeders/              # Scripts to populate reference data
├── [feature-modules]/        # e.g., athletes, coaches, sports, users, auth
│   ├── controllers/          # HTTP request handlers
│   ├── dto/                  # Data Transfer Objects
│   ├── entities/             # TypeORM database models
│   ├── repositories/         # Custom database repositories
│   └── services/             # Business logic
```

**Where to add things:**
- **Entities, DTOs, Controllers, Services, Repositories**: Inside their respective domain module (e.g., `src/athletes/entities/`).
- **Guards & Authentication logic**: Shared guards go in `src/common/guards/`, domain-specific auth logic goes in `src/auth/`.
- **Migrations**: `src/database/migrations/`.
- **Seeders**: `src/database/seeders/`.
- **Shared utilities**: `src/common/utils/`.

## 4. Prerequisites

Before running the backend, ensure you have:

- **Node.js**: v20 or v24 (v24.x recommended based on Docker configuration).
- **npm**: Version 10 or higher.
- **Docker & Docker Compose**: Required for containerized database and full-stack local execution.
- **PostgreSQL**: Optional if you are running the database locally outside of Docker.

## 5. Environment Variables

The application relies on environment variables for configuration. If running via Docker Compose, `.env.docker` is used. If running locally via `npm run start:dev`, a `.env` file should be present in the `backend/` directory.

Create a `.env` file in the `backend/` directory based on this example:

```env
# Database Connection
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=athlete_repository

# Security
JWT_SECRET=a_very_long_random_string_for_development
JWT_EXPIRY=7d

# App Config
PORT=3000
BASE_URL=http://localhost:3000
```

> **Warning**: Never expose real database passwords or production JWT secrets in your `.env` or commit them to version control.

## 6. Installation

Navigate to the `backend/` directory and install the dependencies using `npm`:

```bash
cd backend
npm install
```

## 7. Database Setup

The project uses **PostgreSQL**. 

For local development, it is highly recommended to use the provided Docker Compose configuration to run the database. The application relies entirely on **migrations** for database schema synchronization (`synchronize` is explicitly disabled in TypeORM configuration to prevent accidental data loss).

**Development Workflow:**
1. Start the PostgreSQL Docker container.
2. Run TypeORM migrations to build the schema.
3. Run seeders to populate reference data (Faculties, Departments, Sports).

## 8. Docker Setup

The repository includes a `docker-compose.yml` file at the root.

- **`db`**: A PostgreSQL 15 container. Exposed on host port `5433` (maps to container port `5432`). It includes a `pg_isready` healthcheck.
- **`backend`**: The NestJS application built from the local `Dockerfile`. Exposed on host port `3001` (maps to container port `3000`). Starts only after the database is healthy.

**Commands (run from the repository root):**

```bash
# Start containers in the background (-d) and force a rebuild (--build)
docker-compose up -d --build

# View logs for all containers
docker-compose logs -f

# View logs for the backend only
docker-compose logs -f backend

# Stop and remove the containers
docker-compose down
```

## 9. Starting the Application

You can start the backend application in several ways from the `backend/` directory:

### Local Development (Recommended)

Starts the server with hot-reloading. The server runs on port 3000 by default.

```bash
npm run start:dev
```

### Production

Builds the TypeScript code to JavaScript and runs the compiled output.

```bash
npm run build
npm run start:prod
```

### Verification
If the application started successfully, you will see the following in the console:
```text
Server running on http://localhost:3000
API Documentation available at http://localhost:3000/api-docs
```

## 10. API Documentation

Swagger (OpenAPI) is fully configured for this project.

- **URL**: `http://localhost:3000/api-docs`
- **Authentication**: You can authorize requests directly from the Swagger UI by clicking the "Authorize" button and pasting a valid JWT Bearer token.
- **Testing**: Protected endpoints are marked with a lock icon and require authorization to test.

## 11. Authentication

Authentication is completely stateless, relying on JWT (JSON Web Tokens).

- **Login**: Users authenticate via `POST /auth/login`. On success, the API returns an `access_token`.
- **JWT Usage**: Tokens must be provided in the `Authorization` header as a Bearer token: `Authorization: Bearer <token>`.
- **Guards**: Endpoints are protected by `JwtAuthGuard` by default. Public endpoints are explicitly marked with the `@Public()` decorator.

**Roles:**
The system uses Role-Based Access Control via the `@Roles()` decorator.
- **SPORTS_ADMIN**: Global administrators. They verify athletes, assign coaches, and manage reference data.
- **COACH**: Manage athletes within their assigned sport(s). They verify incoming athletes joining their sport.
- **ATHLETE**: Standard users representing athletes. They manage their own profile and join sports.
- **captain**: A dynamically assigned role (acts as a Coach proxy but cannot assign other captains).

## 12. Public vs Protected Endpoints

By default, all endpoints in the application require a valid JWT unless explicitly decorated with `@Public()`.

**Genuinely Public Endpoints include:**
- `POST /auth/login` - Login endpoint
- `POST /auth/register/*` - Registration endpoints (Athlete, Admin, Coach)
- `GET /sports` - List all sports
- `GET /sports/:id` - View sport details
- `GET /athletes` - Paginated public search for athletes
- `GET /athletes/sport/:sportId` - Get active athletes for a specific sport

Public endpoints will omit sensitive fields (like email and phone number) in their responses.

## 13. Role-Based Access Control

### Admin
- **Role**: `SPORTS_ADMIN`
- **Capabilities**: Can manage any entity. Can perform soft deletes on athletes. Approves athlete verifications, assigns coaches to sports, and manages global reference data (Faculties, Departments, Sports). Can add legacy athletes directly.

### Coach
- **Role**: `COACH`
- **Capabilities**: Can view and manage athletes associated with the sport they are assigned to. Cannot manage reference data or athletes in other sports.

### Captain
- **Role**: `captain` (dynamically assigned)
- **Capabilities**: Operates on behalf of the coach for a specific sport. Has similar operational permissions to a coach but cannot assign or revoke captaincy status.

### Athlete
- **Role**: `ATHLETE`
- **Capabilities**: Can update their own profile, upload documents, and send requests to join sports. They cannot update or view sensitive data of other athletes.

> **Note**: Ownership checks are strictly enforced in the service layer. An athlete attempting to update a profile where `profile.user.id !== requestUser.id` will receive a 403 Forbidden.

## 14. Sports

The Sports system is handled as reference data. 

- **Data**: Examples include Athletics, Basketball, Football, Volleyball, etc.
- **Relationships**:
  - Athletes can belong to **multiple sports**.
  - A sport can only have **one active coach** at a time.
  - An athlete can only have **one primary sport**.
- **Historical Integrity**: When an athlete leaves a sport, or a coach is reassigned, their records are retained as historical records with a `leftAt` timestamp. They are not hard-deleted.

## 15. Registration and Login

1. **Registration**: A user creates an account via the public `POST /auth/register/athlete` endpoint. The API creates a `User` entity and a corresponding `AthleteProfile`.
2. **Login**: The user calls `POST /auth/login` with their email and password.
3. **Issuance**: The system validates the credentials using `bcrypt` and returns a JWT.
4. **Access**: The user attaches the JWT as a Bearer token to subsequent requests.
5. **Authorization**: The `JwtAuthGuard` extracts the role and user ID from the JWT payload. The `RolesGuard` ensures the user possesses the necessary role required by the endpoint.

## 16. Migrations

TypeORM migrations are used exclusively for schema management.

**Commands (run from the `backend/` directory):**

| Action | Command |
| ------ | ------- |
| **Generate Migration** | `npm run migration:generate --name=MigrationName` |
| **Create Empty Migration** | `npm run migration:create --name=MigrationName` |
| **Run Migrations** | `npm run migration:run` |
| **Revert Migration** | `npm run migration:revert` |

**Important Note on Migrations**: Migrations create tables for `users`, `athlete_profiles`, `admin_profiles`, `coach_profiles`, `sports`, `athlete_sports` (relationships), `captain_histories`, and `documents`. They also enforce unique constraints and partial indexes. 

## 17. Seeders

Seeders populate the database with required reference data and a default administrator account.

**Location**: `src/database/seeders/`

**Commands**:
```bash
npm run seed
```

**What it seeds**:
- Default System Admin
- Faculties
- Departments
- Sports
- Document Types, Achievement Types, Competition Categories, and Levels

> **Note**: Seeders include conflict-resolution logic (e.g., checking if an entity exists before inserting), making them safe to run repeatedly.

## 18. Testing

The backend includes a standard Jest testing setup.

**Commands**:
| Purpose | Command |
| ------- | ------- |
| **Unit Tests** | `npm run test` |
| **Watch Mode** | `npm run test:watch` |
| **Coverage** | `npm run test:cov` |
| **E2E Tests** | `npm run test:e2e` |

## 19. Postman

A comprehensive Postman collection is available at:
`backend/postman_collection.json`

**How to use:**
1. Import `postman_collection.json` into your Postman workspace.
2. Set up a Postman Environment with a `baseUrl` variable (e.g., `http://localhost:3000`).
3. Call the `Login` endpoint. The collection is configured to automatically capture the returned `access_token` and set it as an environment variable for subsequent protected requests.
4. Test the API following the typical flow: Login -> View Profile -> Update Profile -> Join Sport.

## 20. Recommended Startup Workflow

From a fresh clone:

```bash
# 1. Enter the project root and start the database
docker-compose up -d db

# 2. Enter backend directory
cd backend

# 3. Install dependencies
npm install

# 4. Copy the environment file
cp .env.example .env  # Or create .env as shown in section 5

# 5. Run migrations to build the schema
npm run migration:run

# 6. Run seeders to populate reference data
npm run seed

# 7. Start the backend server
npm run start:dev
```
Open Swagger at `http://localhost:3000/api-docs`.

## 21. Common Commands

| Purpose                  | Command |
| ------------------------ | ------- |
| Install dependencies     | `npm install` |
| Start development server | `npm run start:dev` |
| Build for production     | `npm run build` |
| Start production server  | `npm run start:prod` |
| Run migrations           | `npm run migration:run` |
| Revert migration         | `npm run migration:revert` |
| Seed database            | `npm run seed` |
| Run tests                | `npm run test` |
| Start Docker env         | `docker-compose up -d --build` (from root) |
| Stop Docker env          | `docker-compose down` (from root) |

## 22. Important Development Notes

### Architectural Rules
- **Repository Pattern**: All database interactions must go through custom repositories extending `BaseRepository`. Do not inject standard TypeORM repositories directly into services.
- **DTO Validation**: All incoming requests must be validated using `class-validator` decorators on DTOs.
- **No `synchronize: true`**: Do not enable TypeORM's auto-synchronize feature in production or development environments, as it can cause catastrophic data loss. Always write and run migrations.

### Data Integrity Rules
- **Coach/Sport Restrictions**: Only one active coach per sport. The system relies on `CoachSport` records with `status = 'active'`.
- **Captain Permissions**: Captains share many coach permissions but are restricted from assigning other captains. This is enforced within the service layer logic.
- **Historical Records**: Do not perform hard deletes on relational tables (like sports assignments or captaincy records). Update the status and add a `leftAt` timestamp.
- **Entity Hydration**: When performing updates via `Object.assign()`, explicitly strip out raw relational UUIDs (e.g., `sportIds`) to prevent corrupting TypeORM entity relation columns.

## 23. Things NOT Currently Implemented

- **Session Invalidation**: While `UserSession`, `PasswordReset`, and `EmailVerification` entities exist in the database schema, they are currently structural stubs. The system uses entirely stateless JWTs and does not persist sessions to the database. Logout functionality is handled purely on the client side by dropping the token.
- **Notifications**: Email and push notifications for events (e.g., "Verification Approved") are not yet implemented.

## 24. API Development Guidelines

When adding a new endpoint, follow these rules:
1. **Define DTOs**: Create Request/Response DTOs in the `dto/` folder. Use `class-validator` for input constraints and `@ApiProperty` for Swagger.
2. **Controller Logic**: Controllers should only parse requests and pass data to the Service. Keep them thin.
3. **Security**: Ensure the endpoint is protected by default. If it must be public, decorate it with `@Public()`. Apply `@Roles(...)` if it requires specific authorization.
4. **Service Logic**: Place all business rules and ownership checks inside the Service layer.
5. **Database Interaction**: Inject the relevant Custom Repository. Ensure all multiple-table writes are wrapped in a TypeORM Transaction (via `DataSource`).
6. **Documentation**: Update the OpenAPI annotations on the controller method to accurately reflect expected response codes and payloads.

## 25. Troubleshooting

- **`MODULE_NOT_FOUND` on Docker Start**: If the backend container crash-loops looking for `/app/dist/main`, ensure that `tsconfig.build.json` includes `"scripts/*"` and `"src/database/seeders/*"` in the `exclude` array to prevent the `dist` folder from incorrectly nesting under `dist/src`.
- **Database Connection Failed**: Ensure the PostgreSQL container is running (`docker ps`) and the credentials in your `.env` (or `.env.docker`) match the `POSTGRES_*` variables inside `docker-compose.yml`.
- **Port 3000 Already in Use**: Another process is binding to port 3000. Stop it, or change the `PORT` variable in your `.env` and `docker-compose.yml` port mappings.
- **Migrations Failing**: If a migration fails due to conflicts, drop the database and recreate it, or use `npm run migration:revert` to step backward. Do not manually edit the database schema.
- **Swagger Returns 403 Forbidden**: You forgot to provide the JWT token, or your token expired. Authorize via the padlock icon at the top of the Swagger UI.
