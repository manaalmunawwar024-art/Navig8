
import { NavLink, Outlet, useLocation } from "react-router-dom";

const navigation = [
  { name: "Dashboard", path: "/app", icon: "▦", end: true },
  { name: "Resources", path: "/app/resources", icon: "▤" },
  { name: "Bookings", path: "/app/bookings", icon: "▣" },
  { name: "Admin Requests", path: "/app/admin-requests", icon: "☷" },
  { name: "Issues & Faults", path: "/app/issues", icon: "⚠" },
  { name: "Maintenance", path: "/app/maintenance", icon: "⚙" },
  { name: "History", path: "/app/history", icon: "◷" },
  { name: "Settings", path: "/app/settings", icon: "☰" },
];

const pageTitles: Record<string, string> = {
  "/app": "Dashboard",
  "/app/resources": "Resources",
  "/app/bookings": "Bookings",
  "/app/admin-requests": "Admin Requests",
  "/app/issues": "Issues & Faults",
  "/app/maintenance": "Maintenance",
  "/app/history": "Resource History",
  "/app/settings": "Settings",
};

function DashboardLayout() {
  const location = useLocation();

  const currentPage =
    pageTitles[location.pathname] || "Navig8 Core";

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
          {navigation.map((item) => (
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

          <p className="institution-name">
            University Workspace
          </p>

          <p className="institution-status">
            Demo Environment
          </p>
        </div>

        {/* Sign out */}
        <div className="sidebar-footer">
          <NavLink to="/" className="nav-item">
            <span aria-hidden="true">↪</span>
            Sign Out
          </NavLink>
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
            <div className="avatar">M</div>

            <div>
              <div className="user-name">
                Demo User
              </div>

              <div className="user-role">
                Student
              </div>
            </div>
          </div>
        </header>

        {/* Individual page content */}
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
