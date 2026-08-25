import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage/index';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { ProtectedRoute } from './lib/layout/ProtectedRoute';
import { DashboardLayout } from './lib/layout/DashboardLayout';

import { LandingPage } from './pages/public/LandingPage';
import { AthleteDirectory } from './pages/public/AthleteDirectory';
import { PublicAthleteProfile } from './pages/public/PublicAthleteProfile';
import { PublicCoachProfile } from './pages/public/PublicCoachProfile/index';

import { useAuthStore } from './lib/stores/authStore';

import { AthleteDashboardHome } from './pages/dashboard/athlete/AthleteDashboardHome';
import { AthleteForms } from './pages/dashboard/athlete/AthleteForms';
import { AthleteFillForm } from './pages/dashboard/athlete/AthleteFillForm/index';
import { AthleteProfileEdit } from './pages/dashboard/athlete/AthleteProfileEdit';
import { AthleteMembers } from './pages/dashboard/athlete/AthleteMembers';
import { AthleteCompetitions } from './pages/dashboard/athlete/AthleteCompetitions/index';

import { CoachDashboardHome } from './pages/dashboard/coach/CoachDashboardHome';
import { CoachRoster } from './pages/dashboard/coach/CoachRoster';
import { CoachRegistrations } from './pages/dashboard/coach/CoachRegistrations';
import { CoachFormResponses } from './pages/dashboard/coach/CoachFormResponses/index';
import { CoachCreateForm } from './pages/dashboard/coach/CoachCreateForm/index';
import { CoachProfileEdit } from './pages/dashboard/coach/CoachProfileEdit';
import { CoachAthleteProfile } from './pages/dashboard/coach/CoachAthleteProfile';
import { CoachCompetitions } from './pages/dashboard/coach/CoachCompetitions/index';

import { AdminDashboardHome } from './pages/dashboard/admin/AdminDashboardHome';
import { AdminUserManagement } from './pages/dashboard/admin/AdminUserManagement';
import { AdminSportsManagement } from './pages/dashboard/admin/AdminSportsManagement';
import { AdminAuditReview } from './pages/dashboard/admin/AdminAuditReview';

const RoleBasedDashboard = () => {
  const { user } = useAuthStore();
  if (user?.role === 'coach') return <CoachDashboardHome />;
  if (user?.role === 'sports_admin') return <AdminDashboardHome />;
  return <AthleteDashboardHome />;
};

const RoleBasedCompetitions = () => {
  const { user } = useAuthStore();
  if (user?.role === 'coach' || user?.role === 'sports_admin' || user?.isCaptain) {
    return <CoachCompetitions />;
  }
  return <AthleteCompetitions />;
};

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: { fontFamily: 'inherit' },
          duration: 4000,
        }}
      />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/directory" element={<AthleteDirectory />} />
        <Route path="/athlete/:id" element={<PublicAthleteProfile />} />
        <Route path="/coach/:id" element={<PublicCoachProfile />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Protected Routes inside DashboardLayout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            {/* Dynamic Dashboard Home */}
            <Route path="/dashboard" element={<RoleBasedDashboard />} />

            {/* Shared / Role-Adaptive Competitions Hub */}
            <Route path="/dashboard/competitions" element={<RoleBasedCompetitions />} />

            {/* Athlete Routes */}
            <Route path="/dashboard/forms" element={<AthleteForms />} />
            <Route path="/dashboard/forms/:id/fill" element={<AthleteFillForm />} />
            <Route path="/dashboard/members" element={<AthleteMembers />} />
            <Route path="/dashboard/profile/athlete/edit" element={<AthleteProfileEdit />} />

            {/* Coach Routes */}
            <Route path="/dashboard/roster" element={<CoachRoster />} />
            <Route path="/dashboard/roster/athlete/:id" element={<CoachAthleteProfile />} />
            <Route path="/dashboard/registrations" element={<CoachRegistrations />} />
            <Route path="/dashboard/coach/registrations/new" element={<CoachCreateForm />} />
            <Route path="/dashboard/coach/registrations/:id/edit" element={<CoachCreateForm />} />
            <Route path="/dashboard/coach/registrations/:id/responses" element={<CoachFormResponses />} />
            <Route path="/dashboard/profile/coach/edit" element={<CoachProfileEdit />} />

            {/* Admin Routes */}
            <Route path="/dashboard/users" element={<AdminUserManagement />} />
            <Route path="/dashboard/sports" element={<AdminSportsManagement />} />
            <Route path="/dashboard/audit" element={<AdminAuditReview />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
