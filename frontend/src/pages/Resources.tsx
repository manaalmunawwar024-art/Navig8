import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "../context/useAuth";
import { api } from "../lib/api";

type Resource = {
  id: number;
  name: string;
  type: string;
  location: string;
  status: "ACTIVE" | "OUT_OF_SERVICE" | "ARCHIVED";
  universityId: number | null;
  facultyId: number | null;
  departmentId: number | null;
  university: { name: string } | null;
  faculty: { name: string } | null;
  department: { name: string } | null;
};

const resourceTypes = ["Laboratory", "Lecture Hall", "Equipment", "Facility", "Room", "Digital Resource"];

export default function Resources() {
  const { user } = useAuth();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [editing, setEditing] = useState<Resource | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const canManage = ["UNIVERSITY_ADMIN", "FACULTY_ADMIN", "DEPARTMENT_ADMIN"].includes(user?.role || "");

  function canManageResource(resource: Resource) {
    if (user?.role === "UNIVERSITY_ADMIN") {
      return user.universityId !== null &&
        resource.universityId === user.universityId &&
        !resource.facultyId &&
        !resource.departmentId;
    }
    if (user?.role === "FACULTY_ADMIN") {
      return user.facultyId !== null &&
        resource.facultyId === user.facultyId &&
        !resource.departmentId;
    }
    if (user?.role === "DEPARTMENT_ADMIN") {
      return user.departmentId !== null && resource.departmentId === user.departmentId;
    }
    return false;
  }

  async function loadResources() {
    setLoading(true);
    setError("");
    try {
      const data = await api<Resource[]>("/api/v1/resources");
      setResources(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load resources.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    api<Resource[]>("/api/v1/resources")
      .then((data) => {
        if (active) setResources(data);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Unable to load resources.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    setMessage("");
    try {
      await api<Resource>("/api/v1/resources", {
        method: "POST",
        body: JSON.stringify({
          name: String(form.get("name")).trim(),
          type: String(form.get("type")),
          location: String(form.get("location")).trim(),
        }),
      });
      setMessage("Resource created successfully.");
      setShowCreate(false);
      await loadResources();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create resource.");
    }
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    const form = new FormData(event.currentTarget);
    setError("");
    setMessage("");
    try {
      await api<Resource>(`/api/v1/resources/${editing.id}`, {
        method: "PUT",
        body: JSON.stringify({
          name: String(form.get("name")).trim(),
          type: String(form.get("type")),
          location: String(form.get("location")).trim(),
        }),
      });
      setMessage("Resource updated successfully.");
      setEditing(null);
      await loadResources();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update resource.");
    }
  }

  async function archiveResource(resource: Resource) {
    if (!window.confirm(`Archive "${resource.name}"?`)) return;
    setError("");
    setMessage("");
    try {
      await api(`/api/v1/resources/${resource.id}`, { method: "DELETE" });
      setMessage("Resource archived successfully.");
      await loadResources();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to archive resource.");
    }
  }

  const filtered = resources.filter((resource) => {
    const matchesSearch = `${resource.name} ${resource.type} ${resource.location}`
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesSearch &&
      (type === "All" || resource.type === type) &&
      (status === "All" || resource.status === status);
  });

  return (
    <div>
      <section className="welcome-banner">
        <div>
          <h2>Resource Discovery</h2>
          <p>View and manage resources within your organizational scope.</p>
        </div>
        {canManage && (
          <button type="button" onClick={() => setShowCreate(true)}>Add Resource</button>
        )}
      </section>

      {error && <p className="login-message" role="alert">{error}</p>}
      {message && <p className="success-message" role="status">{message}</p>}

      <section style={{ marginBottom: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <input className="search-box" type="search" placeholder="Search resources..." value={search} onChange={(event) => setSearch(event.target.value)} />
        <select value={type} onChange={(event) => setType(event.target.value)} style={{ padding: 12 }}>
          <option value="All">All types</option>
          {resourceTypes.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} style={{ padding: 12 }}>
          <option value="All">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="OUT_OF_SERVICE">Out of service</option>
        </select>
      </section>

      {loading ? (
        <p>Loading resources...</p>
      ) : filtered.length === 0 ? (
        <div className="empty-state"><h3>No resources found</h3><p>Try changing the search or filters.</p></div>
      ) : (
        <div className="resource-grid">
          {filtered.map((resource) => (
            <article className="resource-card" key={resource.id}>
              <h3>{resource.name}</h3>
              <p>{resource.type}</p>
              <p>{resource.location}</p>
              <p className="resource-scope">
                {[resource.university?.name, resource.faculty?.name, resource.department?.name].filter(Boolean).join(" / ") || "Organization scope unavailable"}
              </p>
              <span className="resource-tag">{resource.status}</span>
              {canManage && canManageResource(resource) && (
                <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
                  <button type="button" onClick={() => setEditing(resource)}>Edit</button>
                  {resource.status !== "ARCHIVED" && (
                    <button type="button" style={{ background: "#98585D" }} onClick={() => archiveResource(resource)}>Archive</button>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {(showCreate || editing) && (
        <section className="content-card" style={{ marginTop: 24 }}>
          <h2>{editing ? "Edit Resource" : "Create Resource"}</h2>
          <form onSubmit={editing ? handleUpdate : handleCreate} className="issue-form">
            <div className="form-group"><label>Name</label><input name="name" defaultValue={editing?.name} required /></div>
            <div className="form-group"><label>Type</label><select name="type" defaultValue={editing?.type || "Laboratory"}>{resourceTypes.map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className="form-group"><label>Location</label><input name="location" defaultValue={editing?.location} required /></div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="primary-button" type="submit">{editing ? "Save Changes" : "Create"}</button>
              <button type="button" style={{ background: "#64748b" }} onClick={() => { setEditing(null); setShowCreate(false); }}>Cancel</button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
