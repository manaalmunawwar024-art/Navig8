import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { api } from "../lib/api";

type Resource = {
  id: number;
  name: string;
  type: string;
  location: string;
  status: "ACTIVE" | "OUT_OF_SERVICE" | "ARCHIVED";
};

type Activity = {
  id: number;
  action: string;
  entityType: string;
  entityId: number;
  createdAt: string;
  actorUser: { name: string; role: string } | null;
};

type Overview = {
  organization: { university: string | null; faculty: string | null; department: string | null };
  metrics: {
    universities?: number;
    faculties: number;
    departments: number;
    users: number;
    resources: number;
    pendingRegistrations: number;
  };
  recentActivity: Activity[];
};

const roleTitles = {
  MAIN_PLATFORM_ADMIN: "Platform overview",
  UNIVERSITY_ADMIN: "University overview",
  FACULTY_ADMIN: "Faculty overview",
  DEPARTMENT_ADMIN: "Department overview",
  LECTURER: "Lecturer dashboard",
  STUDENT: "Student dashboard",
} as const;

export default function Dashboard() {
  const { user } = useAuth();
  const [overview, setOverview] = useState<Overview | null>(null);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const isAdmin = user?.role.endsWith("_ADMIN") || user?.role === "MAIN_PLATFORM_ADMIN";

  useEffect(() => {
    Promise.all([
      api<Overview>("/api/v1/dashboard/overview"),
      api<Resource[]>("/api/v1/resources"),
    ])
      .then(([dashboard, resourceList]) => {
        setOverview(dashboard);
        setResources(resourceList);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Unable to load dashboard data."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = resources.filter((resource) =>
    `${resource.name} ${resource.type} ${resource.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const organizationPath = [
    overview?.organization.university,
    overview?.organization.faculty,
    overview?.organization.department,
  ].filter(Boolean).join(" / ");
  const metrics = overview?.metrics;

  return (
    <div className="dashboard-page">
      <section className="welcome-banner">
        <div>
          <span className="login-welcome">{roleTitles[user?.role || "STUDENT"]}</span>
          <h2>Welcome, {user?.name}</h2>
          <p>{organizationPath || (user?.role === "MAIN_PLATFORM_ADMIN" ? "All universities" : "Organizational assignment not configured")}</p>
        </div>
        <div className="welcome-icon" aria-hidden="true">🏛️</div>
      </section>

      {error && <p className="login-message" role="alert">{error}</p>}

      <h2 className="section-heading">Overview</h2>
      {loading ? (
        <p role="status">Loading your role-specific dashboard...</p>
      ) : metrics ? (
        <section className="stats-grid">
          {metrics.universities !== undefined && <Metric label="Universities" value={metrics.universities} />}
          {(user?.role === "MAIN_PLATFORM_ADMIN" || user?.role === "UNIVERSITY_ADMIN") && <Metric label="Faculties" value={metrics.faculties} />}
          {user?.role !== "STUDENT" && user?.role !== "LECTURER" && <Metric label="Departments" value={metrics.departments} />}
          {isAdmin && <Metric label="Users in scope" value={metrics.users} />}
          <Metric label="Accessible resources" value={metrics.resources} />
          {isAdmin && <Metric label="Pending registrations" value={metrics.pendingRegistrations} />}
        </section>
      ) : null}

      <section style={{ marginBottom: 28 }}>
        <div className="section-header">
          <div>
            <h2 className="section-heading">Resources in your scope</h2>
            <p>Search resources available to your account.</p>
          </div>
          <Link to="/app/resources">Browse all resources</Link>
        </div>
        <input
          className="search-box"
          type="search"
          placeholder="Search resources by name, type, or location"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </section>

      {loading ? null : filtered.length > 0 ? (
        <div className="resource-grid">
          {filtered.slice(0, 6).map((resource) => (
            <article className="resource-card" key={resource.id}>
              <h3>{resource.name}</h3>
              <p>{resource.type} · {resource.location}</p>
              <span className="resource-tag">{resource.status.replaceAll("_", " ")}</span>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state"><h3>No resources found</h3><p>Resources in your organizational scope will appear here.</p></div>
      )}

      {isAdmin && overview && (
        <section className="content-card" style={{ marginTop: 28 }}>
          <div className="section-header">
            <div><h2>Recent activity</h2><p>Latest actions visible within your administrative scope.</p></div>
            <Link to="/app/history">View history</Link>
          </div>
          {overview.recentActivity.length === 0 ? (
            <p className="empty-message">No recent activity in your scope.</p>
          ) : (
            <div className="request-list">
              {overview.recentActivity.map((event) => (
                <article className="request-card" key={event.id}>
                  <div className="request-card-header">
                    <div><h3>{event.action.replaceAll("_", " ")}</h3><p>{event.entityType} #{event.entityId}</p></div>
                    <time dateTime={event.createdAt}>{new Date(event.createdAt).toLocaleString()}</time>
                  </div>
                  <p>By {event.actorUser?.name || "Unknown actor"}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <article className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value.toLocaleString()}</div>
    </article>
  );
}
