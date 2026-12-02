import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { api } from "../lib/api";

type University = { id: number; name: string; code: string };
type Faculty = { id: number; name: string; universityId: number };
type Department = { id: number; name: string; facultyId: number };

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [universities, setUniversities] = useState<University[]>([]);
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [organizationsLoading, setOrganizationsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadOrganizations() {
    const [u, f, d] = await Promise.all([
      api<University[]>("/api/v1/universities"),
      api<Faculty[]>("/api/v1/faculties"),
      api<Department[]>("/api/v1/departments"),
    ]);
    setUniversities(u);
    setFaculties(f);
    setDepartments(d);
  }

  useEffect(() => {
    let active = true;
    Promise.all([
      api<University[]>("/api/v1/universities"),
      api<Faculty[]>("/api/v1/faculties"),
      api<Department[]>("/api/v1/departments"),
    ])
      .then(([u, f, d]) => {
        if (!active) return;
        setUniversities(u);
        setFaculties(f);
        setDepartments(d);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Unable to load organizations.");
      })
      .finally(() => {
        if (active) setOrganizationsLoading(false);
      });
    return () => { active = false; };
  }, []);

  async function submitOrganization(
    event: FormEvent<HTMLFormElement>,
    endpoint: string,
    buildPayload: (data: FormData) => object,
    label: string,
  ) {
    event.preventDefault();
    setError("");
    setMessage("");
    const form = event.currentTarget;
    try {
      await api(endpoint, { method: "POST", body: JSON.stringify(buildPayload(new FormData(form))) });
      await loadOrganizations();
      form.reset();
      setMessage(`${label} created successfully.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Unable to create ${label.toLowerCase()}.`);
    }
  }

  const universityForProfile = universities.find((item) => item.id === user?.universityId);
  const facultyForProfile = faculties.find((item) => item.id === user?.facultyId);
  const departmentForProfile = departments.find((item) => item.id === user?.departmentId);
  const mayManageOrganizations = ["MAIN_PLATFORM_ADMIN", "UNIVERSITY_ADMIN", "FACULTY_ADMIN"].includes(user?.role || "");

  async function signOut() {
    setError("");
    try {
      await logout();
      navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign out.");
    }
  }

  return (
    <div className="page-content settings-page">
      <div className="page-heading"><div><h1>Account & Organization</h1><p>Your active profile, organizational assignment, and authorized organization controls.</p></div></div>
      <div className="settings-card">
        <h2>Profile</h2>
        <div className="settings-form-grid">
          <div className="settings-form-group"><label>Name</label><input value={user?.name || ""} readOnly /></div>
          <div className="settings-form-group"><label>Email</label><input value={user?.email || ""} readOnly /></div>
          <div className="settings-form-group"><label>Role</label><input value={user?.role.replaceAll("_", " ") || ""} readOnly /></div>
          <div className="settings-form-group"><label>Status</label><input value={user?.status || ""} readOnly /></div>
          <div className="settings-form-group"><label>University</label><input value={universityForProfile?.name || (user?.role === "MAIN_PLATFORM_ADMIN" ? "Platform-wide" : "Not assigned")} readOnly /></div>
          <div className="settings-form-group"><label>Faculty</label><input value={facultyForProfile?.name || "Not assigned"} readOnly /></div>
          <div className="settings-form-group"><label>Department</label><input value={departmentForProfile?.name || "Not assigned"} readOnly /></div>
        </div>
      </div>
      {error && <p className="login-message" role="alert">{error}</p>}
      {message && <p className="success-message" role="status">{message}</p>}

      <section className="settings-card">
        <h2>University Hierarchy</h2>
        <p className="settings-description">{organizationsLoading ? "Loading organization counts..." : `${universities.length} universities · ${faculties.length} faculties · ${departments.length} departments`}</p>
        {organizationsLoading ? <p role="status">Loading organization hierarchy...</p> : universities.length === 0 ? <p className="empty-message">No organizations have been created yet.</p> : (
          <div className="organization-list">
            {universities.map((university) => (
              <article className="organization-card" key={university.id}>
                <h3>{university.name} <span>({university.code})</span></h3>
                {faculties.filter((faculty) => faculty.universityId === university.id).length === 0 ? (
                  <p>No faculties yet.</p>
                ) : faculties.filter((faculty) => faculty.universityId === university.id).map((faculty) => (
                  <div className="organization-faculty" key={faculty.id}>
                    <h4>{faculty.name}</h4>
                    <ul>
                      {departments.filter((department) => department.facultyId === faculty.id).map((department) => <li key={department.id}>{department.name}</li>)}
                      {departments.every((department) => department.facultyId !== faculty.id) && <li>No departments yet.</li>}
                    </ul>
                  </div>
                ))}
              </article>
            ))}
          </div>
        )}
      </section>

      {mayManageOrganizations && (
        <section className="settings-card">
          <h2>Manage Organizations</h2>
          {user?.role === "MAIN_PLATFORM_ADMIN" && (
            <form onSubmit={(event) => submitOrganization(event, "/api/v1/universities", (data) => ({ name: String(data.get("name")).trim(), code: String(data.get("code")).trim() }), "University")} className="settings-form-grid">
              <div className="settings-form-group"><label htmlFor="universityName">University name</label><input id="universityName" name="name" required /></div>
              <div className="settings-form-group"><label htmlFor="universityCode">University code</label><input id="universityCode" name="code" required /></div>
              <button type="submit" className="settings-save-button">Create University</button>
            </form>
          )}
          {(user?.role === "MAIN_PLATFORM_ADMIN" || user?.role === "UNIVERSITY_ADMIN") && (
            <form onSubmit={(event) => submitOrganization(event, "/api/v1/faculties", (data) => ({
              name: String(data.get("name")).trim(),
              universityId: user.role === "MAIN_PLATFORM_ADMIN" ? Number(data.get("universityId")) : user.universityId,
            }), "Faculty")} className="settings-form-grid">
              <div className="settings-form-group"><label htmlFor="facultyName">Faculty name</label><input id="facultyName" name="name" required /></div>
              {user.role === "MAIN_PLATFORM_ADMIN" && <div className="settings-form-group"><label htmlFor="facultyUniversity">University</label><select id="facultyUniversity" name="universityId" required defaultValue=""><option value="" disabled>Select a university</option>{universities.map((university) => <option value={university.id} key={university.id}>{university.name}</option>)}</select></div>}
              <button type="submit" className="settings-save-button">Create Faculty</button>
            </form>
          )}
          {(user?.role === "MAIN_PLATFORM_ADMIN" || user?.role === "FACULTY_ADMIN") && (
            <form onSubmit={(event) => submitOrganization(event, "/api/v1/departments", (data) => ({
              name: String(data.get("name")).trim(),
              facultyId: user.role === "MAIN_PLATFORM_ADMIN" ? Number(data.get("facultyId")) : user.facultyId,
            }), "Department")} className="settings-form-grid">
              <div className="settings-form-group"><label htmlFor="departmentName">Department name</label><input id="departmentName" name="name" required /></div>
              {user.role === "MAIN_PLATFORM_ADMIN" && <div className="settings-form-group"><label htmlFor="departmentFaculty">Faculty</label><select id="departmentFaculty" name="facultyId" required defaultValue=""><option value="" disabled>Select a faculty</option>{faculties.map((faculty) => <option value={faculty.id} key={faculty.id}>{faculty.name}</option>)}</select></div>}
              <button type="submit" className="settings-save-button">Create Department</button>
            </form>
          )}
        </section>
      )}
      <button type="button" className="settings-save-button" onClick={() => void signOut()}>Sign Out</button>
    </div>
  );
}
