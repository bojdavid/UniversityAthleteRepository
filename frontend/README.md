# Digital Repository for Student Athlete Profiles - Frontend

This is the frontend application for the Digital Repository for Student Athlete Profiles and Sporting Achievements. It is a modern, responsive Single Page Application (SPA) designed to provide specific workflows for Student Athletes, Coaches, and Sports Administrators.

## Tech Stack

- **Framework**: [React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with a custom Fluid Design System
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/) (for Authentication/Session state)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **API Client**: [Axios](https://axios-http.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Core Architecture

The frontend is built with scalability and role-based access control in mind. 

### Folder Structure

```
frontend/
├── src/
│   ├── lib/
│   │   ├── api/          # Axios client, interceptors, and API service functions
│   │   ├── components/   # Reusable UI components (Buttons, Cards, Inputs, Tables)
│   │   ├── layout/       # Shared layouts (DashboardLayout, ProtectedRoute)
│   │   ├── stores/       # Zustand state stores (authStore)
│   │   └── utils/        # Utility functions (Tailwind class merging via cn.ts)
│   ├── pages/
│   │   ├── auth/         # Login and Role-based Registration pages
│   │   ├── public/       # Public-facing pages (Landing, Directory, Athlete Profile)
│   │   └── dashboard/
│   │       ├── athlete/  # Views specific to Athletes (Forms, Profile Management)
│   │       ├── coach/    # Views specific to Coaches (Roster, Form Approvals)
│   │       └── admin/    # Views specific to Admins (User, Sports, & Audit Management)
│   ├── App.tsx           # Application router and layout orchestrator
│   ├── index.css         # Tailwind directives and core Design Tokens (CSS Variables)
│   └── main.tsx          # React application entry point
```

### Authentication & Role-Based Routing

The application integrates with the NestJS backend via JWT authentication.
1. **API Interceptors**: `src/lib/api/client.ts` automatically attaches the JWT token to the `Authorization: Bearer` header of every request. If a 401 response is received, the interceptor clears the session and redirects to `/login`.
2. **Protected Routes**: The `<ProtectedRoute>` component strictly guards dashboard routes, ensuring only authenticated users can access them.
3. **Role-Based Views**: In `App.tsx`, the `RoleBasedDashboard` component dynamically routes users to the appropriate Dashboard Home based on their backend `UserRole` (`athlete`, `coach`, or `sports_admin`). The `DashboardLayout` also actively adapts the sidebar navigation links depending on this role.

### Fluid Design System

The application relies heavily on modern CSS layout properties and a tailored Tailwind CSS configuration.
- Base tokens (Colors, Typography, Spacing, Shadows) are defined as native CSS variables in `src/index.css`.
- We utilize CSS `clamp()` functions heavily for typography and spacing (`--s3`, `--text-h1`, etc.) to ensure that the UI gracefully scales from small mobile screens up to ultra-wide displays without needing aggressive media query breakpoints.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation & Execution

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

### Environment Configuration

Ensure that the Vite dev server knows where the NestJS backend is located. By default, Axios is configured to communicate with `http://localhost:3000`. If you need to change this, create a `.env` file in the `frontend` root and modify the base URL mapping accordingly (or modify `client.ts` directly for local testing).
