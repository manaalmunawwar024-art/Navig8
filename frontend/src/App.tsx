
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/useAuth";
import type { UserRole } from "./context/auth.types";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import DashboardLayout from "./components/layout/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import AdminRequests from "./pages/AdminRequests";
import History from "./pages/History";
import Settings from "./pages/Settings";
import UserDirectory from "./pages/UserDirectory";

function ProtectedLayout() {
  const { user, loading, authError, refreshUser } = useAuth();

  if (loading) {
    return <div style={{ padding: 40 }}>Loading your workspace...</div>;
  }
  if (authError) {
    return (
      <div role="alert" style={{ maxWidth: 560, margin: "12vh auto", padding: 32 }}>
        <h1>Unable to restore your session</h1>
        <p>{authError}</p>
        <button type="button" onClick={() => void refreshUser()}>Retry</button>
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}

function RequireRoles({ roles }: { roles: UserRole[] }) {
  const { user } = useAuth();
  return user && roles.includes(user.role) ? <Outlet /> : <Navigate to="/app" replace />;
}

const administrativeRoles: UserRole[] = [
  "MAIN_PLATFORM_ADMIN",
  "UNIVERSITY_ADMIN",
  "FACULTY_ADMIN",
  "DEPARTMENT_ADMIN",
];

function App() {
  return (
    <Routes>
      {/* Authentication pages */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Main application pages */}
      <Route element={<ProtectedLayout />}>
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="resources" element={<Resources />} />
          <Route element={<RequireRoles roles={administrativeRoles} />}>
            <Route path="admin-requests" element={<AdminRequests />} />
            <Route path="history" element={<History />} />
          </Route>
          <Route element={<RequireRoles roles={["MAIN_PLATFORM_ADMIN"]} />}>
            <Route path="users" element={<UserDirectory />} />
          </Route>
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Redirect unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
