# Athlete Repository — Frontend Application ⚡🎨

> **Elite Scholastic Athletics Web Application**  
> Built with React 18, Vite, TypeScript, Tailwind CSS, and Zustand for the University of Ibadan Directorate of Sports.

---

## 1. Overview & Core Roles

The frontend is a modern, responsive Single Page Application (SPA) designed to provide purpose-built experiences across 4 primary user roles:

* **Public Users / Scouts**: Landing page hero, athlete directory search, varsity sport bento cards, public athlete dossiers, and coaching staff profiles.
* **Student-Athletes**: Personal athletic/academic profile editor, competition participation recording, achievement medal submissions, clearance form compliance, and teammate rosters.
* **Varsity Coaches**: Squad roster management, inline athlete approvals, tournament criteria catalog management, medal/competition review queues, team captaincy nominations, and dynamic clearance form builder with CSV export.
* **Team Captains**: Co-pilot dashboard with sport-scoped permissions to review teammate achievements/competitions and assist in criteria management.
* **Sports Administrators**: Directorate metrics overview, coach verification queue, legacy athlete registration, user management, and sports catalog management.

---

## 2. External Packages & Dependencies

| Package / Module | Purpose |
| :--- | :--- |
| **`react` & `react-dom` (v18)** | Declarative UI rendering, hooks lifecycle (`useState`, `useEffect`, `useCallback`, `useMemo`), and concurrent mode. |
| **`vite` (v8)** | High-speed frontend build tool and hot-module-replacement (HMR) development server. |
| **`typescript` (v5)** | Static type safety, strict interface contracts, and module compilation. |
| **`react-router-dom` (v7)** | Client-side routing, protected routes (`<ProtectedRoute>`), role-based navigation redirects, and URL parameters. |
| **`zustand`** | Lightweight global state management for authentication tokens, active user session, and persistence. |
| **`react-hook-form`** | Uncontrolled form inputs, performance optimization, and form state tracking. |
| **`@hookform/resolvers` & `zod`** | Schema-driven form validation and runtime type inference. |
| **`axios`** | REST HTTP client with request/response interceptors that automatically attach Bearer JWT tokens and handle 401 unauthenticated redirects. |
| **`lucide-react`** | High-density icon library for athletic UI components, navigation, and badges. |
| **`clsx` & `tailwind-merge`** | Conditional CSS class merging and Tailwind class conflict resolution (`cn` utility). |
| **`tailwindcss` (v4)** | Utility-first CSS framework styled with custom collegiate heritage tokens. |

---

## 3. Directory Structure & Architecture

```text
frontend/src/
├── App.tsx                        # Root router, query providers, and role-based redirector
├── main.tsx                       # React application entry point
├── index.css                      # Tailwind directives, CSS design tokens, and fluid typography
│
├── components/                    # Reusable UI & domain-specific components
│   ├── layout/                    # Shell navigation layouts
│   │   ├── Navbar.tsx             # Top navigation bar
│   │   ├── Sidebar.tsx            # Adaptive role-specific sidebar navigation rail
│   │   └── DashboardLayout.tsx    # Authenticated dashboard wrapper
│   ├── ui/                        # Low-level reusable UI kit (Button, Card, Modal, Table, Badge, Toast)
│   ├── achievements/              # Medal display cards, review dialogs, award selectors
│   ├── competitions/              # Criteria managers, participation dialogs, filter bars
│   └── forms/                     # Form field renderer for dynamic clearance questionnaires
│
├── lib/                           # Core business logic, APIs, hooks & stores
│   ├── api/                       # Typed REST services communicating with NestJS
│   │   ├── client.ts              # Axios instance with JWT interceptors
│   │   ├── auth.ts                # Login, register, forgot-password API calls
│   │   ├── athletes.ts            # Athlete profiles, rosters, legacy entries
│   │   ├── coaches.ts             # Coach profiles, sport assignments, captaincies
│   │   ├── competitions.ts        # Tournament criteria, participations, reviews
│   │   ├── achievements.ts        # Medal records, verification endpoints
│   │   ├── forms.ts               # Clearance templates, athlete answers, CSV export
│   │   ├── sports.ts              # Varsity sports catalog
│   │   └── users.ts               # User accounts & admin controls
│   │
│   ├── hooks/                     # Custom hooks organized by FEATURE DOMAIN
│   │   ├── achievements/          # useAthleteAchievements, useCoachAchievements
│   │   ├── admin/                 # useAdminUsers, useAdminSports, useAdminStats
│   │   ├── athletes/              # useAthleteProfile, useAthleteRoster, useAthleteVerification
│   │   ├── auth/                  # useAuth, useSession
│   │   ├── captain/               # useCaptainManagement
│   │   ├── coach/                 # useCoachRoster, useCoachVerification
│   │   ├── competitions/          # useAthleteCompetitions, useCoachCompetitions, useCompetitionCriteria
│   │   ├── shared/                # useDebounce, usePagination, useToast
│   │   ├── teams/                 # useTeamRoster, useSportsList
│   │   └── users/                 # useUserManagement
│   │
│   ├── stores/                    # Zustand stores
│   │   └── authStore.ts           # Token storage, user profile, isAuthenticated flag
│   │
│   ├── types/                     # Shared TypeScript interfaces & models
│   └── utils/                     # Helper utilities (e.g., cn.ts for className merging)
│
└── pages/                         # Pure page compositions
    ├── auth/                      # Login, Coach Register, Athlete Register, Forgot Password
    ├── public/                    # Landing, Public Athlete Directory, Public Profiles
    └── dashboard/                 # Role-restricted dashboard portals
        ├── athlete/               # Athlete Dashboard, Clearance Forms, Teammates
        ├── coach/                 # Coach Dashboard, Roster Management, Form Builder
        ├── captain/               # Captain Co-Pilot Dashboard & Review Queue
        └── admin/                 # Admin Dashboard, Coach Queue, User Registry
```

---

## 4. Design System & Styling Tokens

Defined in `src/index.css` using CSS custom properties:

* **Primary (`#002147`)**: University of Ibadan Deep Navy — navigation rails, headers, primary buttons.
* **Secondary (`#FFD700`)**: Trophy Gold — victory badges, active menu indicators, trophy highlights.
* **UI Blue Tint (`#E4F1FF`)**: Subtle card backgrounds and banner badges.
* **Success (`#10B981`)**: Verified athlete badges and approved submissions.
* **Warning (`#F59E0B`)**: Pending reviews and deadline countdowns.
* **Fluid Layouts**: Bento Grid architecture with mobile-responsive flex/grid adaptations.

---

## 5. Environment Configuration

Create a `.env` file in `frontend/` (optional, defaults to `http://localhost:3000`):

```env
VITE_API_URL=http://localhost:3000
```

---

## 6. How to Run

### Installation
```bash
npm install
```

### Development Mode
```bash
npm run dev
```
*The development server will start at `http://localhost:5173`.*

### Production Build & Type Checking
```bash
# Type check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 7. Authentication Flow & Role Routing

1. **User Sign In**: The user enters credentials on `/login`. The backend returns a signed JWT token and user profile.
2. **Session Persistence**: `authStore` stores the token and user metadata in `localStorage`.
3. **Automatic Authorization Headers**: `src/lib/api/client.ts` attaches the token to all outgoing requests via an Axios request interceptor.
4. **Dynamic Redirection**: When accessing `/dashboard`, `RoleBasedDashboard` evaluates the active user's `role` and routes them to:
   * `/dashboard/athlete` for athletes.
   * `/dashboard/coach` for coaches.
   * `/dashboard/admin` for sports administrators.
   * Special co-pilot tabs for team captains.
5. **Unauthorized Interception**: If the backend returns `401 Unauthorized`, the Axios response interceptor clears the session and redirects the user to `/login`.
