
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import { useEffect, useState } from "react";
import { api } from "../../lib/api";

const navigation = [
  { name: "Dashboard", path: "/app", icon: "▦", end: true },
  { name: "Resources", path: "/app/resources", icon: "▤" },
  { name: "Admin Requests", path: "/app/admin-requests", icon: "☷" },
  { name: "History", path: "/app/history", icon: "◷" },
  { name: "Settings", path: "/app/settings", icon: "☰" },
  { name: "User Directory", path: "/app/users", icon: "♙" },
];

type DashboardOrg = {
  organization: { university: string | null; faculty: string | null; department: string | null };
};

const pageTitles: Record<string, string> = {
  "/app": "Dashboard",
  "/app/resources": "Resources",
  "/app/admin-requests": "Admin Requests",
  "/app/users": "User Directory",
  "/app/history": "Resource History",
  "/app/settings": "Settings",
};

function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [organization, setOrganization] = useState<DashboardOrg["organization"] | null>(null);
  const [logoutError, setLogoutError] = useState("");

  const currentPage =
    pageTitles[location.pathname] || "Navig8 Core";
  const canReviewUsers = user?.role === "UNIVERSITY_ADMIN" ||
    user?.role === "FACULTY_ADMIN" ||
    user?.role === "DEPARTMENT_ADMIN";
  const canSeeHistory = canReviewUsers || user?.role === "MAIN_PLATFORM_ADMIN";

  useEffect(() => {
    api<DashboardOrg>("/api/v1/dashboard/overview")
      .then((overview) => setOrganization(overview.organization))
      .catch(() => setOrganization(null));
  }, []);

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
      navigate("/", { replace: true });
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : "Unable to sign out.");
    }
  }

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">N</div>

          <div>
            <div className="brand-name">Navig8 Core</div>
            <div className="brand-subtitle">
              Resource Management
            </div>
          </div>
        </div>

        <p className="nav-label">Workspace</p>

        <nav className="nav-list">
          {navigation
            .filter((item) => item.path !== "/app/admin-requests" || canReviewUsers || user?.role === "MAIN_PLATFORM_ADMIN")
            .filter((item) => item.path !== "/app/history" || canSeeHistory)
            .filter((item) => item.path !== "/app/users" || user?.role === "MAIN_PLATFORM_ADMIN")
            .map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* University information */}
        <div className="institution-info">
          <p className="nav-label">Your Institution</p>

          <p className="institution-name">{organization?.university || (user?.role === "MAIN_PLATFORM_ADMIN" ? "Platform-wide" : "Organization unavailable")}</p>

          <p className="institution-status">{[organization?.faculty, organization?.department].filter(Boolean).join(" / ") || user?.role.replaceAll("_", " ")}</p>
        </div>

        {/* Sign out */}
        <div className="sidebar-footer">
          <button type="button" className="nav-item" onClick={handleLogout}>
            <span aria-hidden="true">↪</span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="page-eyebrow">
              Navig8 Core / Workspace
            </p>

            <h1 className="page-title">
              {currentPage}
            </h1>
          </div>

          {/* User profile */}
          <div className="user-profile">
            <div className="avatar">{user?.name?.charAt(0).toUpperCase() || "U"}</div>

            <div>
              <div className="user-name">
                {user?.name || "User"}
              </div>

              <div className="user-role">
                {user?.role.replaceAll("_", " ") || ""}
              </div>
            </div>
          </div>
        </header>
        {logoutError && <p className="login-message" role="alert">{logoutError}</p>}

        {/* Individual page content */}
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
