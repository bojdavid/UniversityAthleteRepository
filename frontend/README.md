# Athlete Repository — Frontend Application ⚡🎨

> **Elite Scholastic Athletics Web Application**  
> Built with React 19, Vite, TypeScript, Tailwind CSS v4, Zustand, and Sonner for the University of Ibadan Directorate of Sports.  
> **Live URL**: [https://university-athlete-repository.vercel.app](https://university-athlete-repository.vercel.app)

---

## 1. Overview & Core Roles

The frontend is a modern, responsive Single Page Application (SPA) designed to provide purpose-built experiences across 4 primary user roles:

* **Public Users & Talent Scouts**: Interactive landing page hero with stats ribbon, searchable athlete directory, varsity sport bento grid, public athlete dossiers, and coaching staff profiles.
* **Student-Athletes**: Personal athletic/academic profile editor, competition participation recording, achievement medal submissions, clearance form compliance questionnaires, and teammate rosters.
* **Varsity Coaches**: Squad roster management, inline athlete approvals, tournament criteria catalog management, medal/competition review queues, team captaincy nominations, and dynamic clearance form builder with live CSV export.
* **Team Captains**: Co-pilot dashboard with sport-scoped permissions to review teammate achievements/competitions and assist in criteria management.
* **Sports Directorate Administrators**: Administrative metrics overview, coach verification queue, legacy athlete registration, user management, and sports catalog management.

---

## 2. Modules & Libraries Used

| Package / Module | Version | Purpose & Usage |
| :--- | :--- | :--- |
| **`react` & `react-dom`** | `^19.2.8` | Declarative UI rendering, hooks lifecycle (`useState`, `useEffect`, `useCallback`, `useMemo`), and concurrent mode. |
| **`vite`** | `^8.2.0` | High-speed frontend build tool and hot-module-replacement (HMR) development server. |
| **`typescript`** | `~6.0.2` | Static type safety, strict interface contracts, and module compilation. |
| **`react-router-dom`** | `^7.18.2` | Client-side routing, protected routes (`<ProtectedRoute>`), and role-based redirects (`RoleBasedDashboard`). |
| **`zustand`** | `^5.0.14` | Global state management for authentication tokens, active user session, and local storage persistence. |
| **`sonner`** | `^2.0.8` | Modern, responsive toast notifications for success confirmations, validation feedback, and server error messages. |
| **`react-hook-form`** | `^7.85.0` | Performant form state management with uncontrolled inputs. |
| **`@hookform/resolvers` & `zod`** | `^5.7.1` / `^4.4.3` | Schema-driven form validation and runtime type inference. |
| **`axios`** | `^1.19.0` | HTTP client configured with request/response interceptors to automatically attach Bearer JWT tokens and handle 401 unauthenticated redirects. |
| **`lucide-react`** | `^1.30.0` | Icon library for athletic UI components, navigation, medals, and badges. |
| **`clsx` & `tailwind-merge`** | `^2.1.1` / `^3.6.0` | Conditional CSS class merging and Tailwind class conflict resolution (`cn` utility). |
| **`tailwindcss` & `@tailwindcss/vite`** | `^4.3.3` | Utility-first CSS framework with CSS variables design tokens. |

---

## 3. Directory Structure

```text
frontend/src/
├── App.tsx                        # Root router, Sonner <Toaster />, and role-based redirector
├── main.tsx                       # Application entry point
├── index.css                      # Tailwind directives, CSS design tokens, and typography
│
├── assets/                        # Static assets & icons
│
├── lib/                           # Core business logic, APIs, hooks & stores
│   ├── api/                       # Typed REST services communicating with NestJS
│   │   ├── client.ts              # Axios instance with JWT interceptors & base URL config
│   │   ├── auth.ts                # Login, register, forgot/reset password API calls
│   │   ├── athletes.ts            # Athlete profiles, rosters, legacy entries
│   │   ├── coaches.ts             # Coach profiles, sport assignments, captaincies
│   │   ├── competitions.ts        # Tournament criteria, participations, reviews
│   │   ├── achievements.ts        # Medal records, verification endpoints
│   │   ├── forms.ts               # Clearance templates, athlete answers, CSV export
│   │   ├── faculties.ts           # Academic faculties and cascaded departments
│   │   ├── sports.ts              # Varsity sports catalog
│   │   └── users.ts               # User accounts & admin controls
│   │
│   ├── components/                # Domain-specific and shared UI components
│   │   ├── shared/                # Low-level UI Kit (Button, Card, Input, Select, Textarea, Checkbox, Table, Badge, Spinner, ProfileImageUpload)
│   │   ├── auth/                  # LoginForm, AthleteRegistrationForm, CoachRegistrationForm, ForgotPasswordForm, ResetPasswordForm
│   │   ├── athlete/               # AthleteProfileForm, AthleteAchievementsTable, AthleteCompetitionsTable, AthleteFormCard, AthleteFormFieldsRenderer, etc.
│   │   ├── coach/                 # CoachProfileForm, AthleteRosterTable, CoachReviewModal, CoachCriteriaModal, CoachDirectLogModal, AssignCaptainModal, FormResponsesTable, etc.
│   │   ├── admin/                 # AdminPendingCoaches, AdminUserTable, AdminSportsList, AdminCompetitionTypesList, AdminSportModal, etc.
│   │   ├── captain/               # CaptainBadge
│   │   └── public/                # PublicAthleteHero, PublicAthleteDetails, PublicCoachHero, PublicCoachBio, PublicCoachSports, etc.
│   │
│   ├── hooks/                     # Custom hooks organized by FEATURE DOMAIN
│   │   ├── auth/                  # useLogin, useRegistration
│   │   ├── athletes/              # useAthleteProfileEdit, useAthleteForm, useAthleteForms
│   │   ├── coach/                 # useCoachAthleteProfile, useCoachForm, useCoachRoster
│   │   ├── competitions/          # useAthleteRecordCompetition, useAthleteSubmitAchievement, useCoachCriteriaCatalog, useCoachReviewQueue, useCoachDirectLog
│   │   ├── admin/                 # useAdminSportsManagement, useAdminUserManagement
│   │   ├── captain/               # Captain management hooks
│   │   └── teams/                 # Team and roster hooks
│   │
│   ├── layout/                    # Shell navigation layouts
│   │   ├── Navbar.tsx             # Top navigation bar
│   │   ├── Sidebar.tsx            # Adaptive role-specific sidebar navigation rail
│   │   └── DashboardLayout.tsx    # Authenticated dashboard wrapper
│   │
│   ├── stores/                    # Zustand stores
│   │   └── authStore.ts           # Token storage, user profile, role state & persistence
│   │
│   ├── types/                     # Shared TypeScript interfaces & models
│   └── utils/                     # Helper utilities (e.g., cn.ts)
│
└── pages/                         # Page-level route views
    ├── auth/                      # LoginPage, RegisterPage, ForgotPasswordPage, ResetPasswordPage
    ├── public/                    # LandingPage, AthleteDirectory, PublicAthleteProfile, PublicCoachProfile
    └── dashboard/                 # Role-restricted dashboard portals
        ├── RoleBasedDashboard.tsx # Dynamic role redirector
        ├── athlete/               # AthleteDashboard, AthleteProfileEdit, AthleteFillForm, AthleteForms, AthleteCompetitions, AthleteAchievements, AthleteTeammates
        ├── coach/                 # CoachDashboard, CoachProfileEdit, CoachRoster, CoachAthleteProfile, CoachRegistrations, CoachFormCreate, CoachFormResponses, CoachCompetitions
        └── admin/                 # AdminDashboard, AdminUsers, AdminSports
```

---

## 4. Design System & Aesthetics

Defined in `src/index.css` using CSS custom properties matching the University of Ibadan collegiate palette:

* **Deep Navy (`#002147`)**: Institutional branding, headers, navigation rail, and primary buttons.
* **Trophy Gold (`#FFD700`)**: Accents, victory badges, active menu indicators, and highlight CTAs.
* **UI Blue Tint (`#E4F1FF`)**: Subtle card backgrounds, tags, and banner badges.
* **Verified Emerald (`#10B981`)**: Approved athletes, cleared statuses, and success toasts.
* **Clearance Amber (`#F59E0B`)**: Pending reviews, deadline countdowns, and warning states.
* **Typography**: Clean modern typography (`Inter`, `300-800`), uppercase tracked labels (`.label-caps`).
* **Interactive Feedback**: Full integration with Sonner toast system for instantaneous feedback without disruptive modal alerts.

---

## 5. Environment Configuration

Create a `.env` file in the `frontend/` directory (see `.env.example`):

```env
VITE_API_URL=https://university-athlete-repository.onrender.com
```

*For local backend development, set `VITE_API_URL=http://localhost:3000`.*

---

## 6. Getting Started

### Installation
```bash
cd frontend
npm install
```

### Development Server
```bash
npm run dev
```
*The development server will run at `http://localhost:5173`.*

### Type-Check & Production Build
```bash
# Type check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 7. Authentication Flow & Role Routing

1. **User Sign In**: User submits credentials on `/login`. The backend returns a signed JWT token and user profile.
2. **Session Persistence**: `authStore` stores the token and user metadata in `localStorage`.
3. **Automatic Authorization Headers**: `src/lib/api/client.ts` attaches the token to all outgoing requests via an Axios request interceptor.
4. **Dynamic Redirection**: When navigating to `/dashboard`, `RoleBasedDashboard` evaluates the active user's `role` and routes them:
   * `/dashboard/athlete` for student-athletes.
   * `/dashboard/coach` for varsity coaches.
   * `/dashboard/admin` for sports administrators.
5. **Unauthorized Interception**: If the backend returns `401 Unauthorized`, the Axios response interceptor clears the session and redirects the user to `/login`.
6. **Toast Feedback**: Every action (logins, registrations, approvals, tournament logging, form publishing, image uploads) triggers a rich Sonner toast notification.
