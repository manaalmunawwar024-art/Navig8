import { useEffect, useState } from "react";
import { api } from "../lib/api";

type Registration = {
  id: number;
  name: string;
  email: string;
  role: "STUDENT" | "LECTURER";
  status: "PENDING";
  universityId: number;
  facultyId: number;
  departmentId: number | null;
  createdAt: string;
  university: { name: string } | null;
  faculty: { name: string } | null;
  department: { name: string } | null;
};

export default function AdminRequests() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadRegistrations() {
    setLoading(true);
    setError("");
    try {
      const payload = await api<{ count: number; registrations: Registration[] }>("/api/v1/users/pending");
      setRegistrations(payload.registrations);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load pending registrations.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    api<{ count: number; registrations: Registration[] }>("/api/v1/users/pending")
      .then((payload) => {
        if (active) setRegistrations(payload.registrations);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Unable to load pending registrations.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  async function review(id: number, action: "approve" | "reject") {
    setError("");
    setMessage("");
    try {
      const payload = await api<{ message: string }>(`/api/v1/users/${id}/${action}`, { method: "PATCH" });
      setMessage(payload.message);
      await loadRegistrations();
    } catch (err) {
      setError(err instanceof Error ? err.message : `Unable to ${action} registration.`);
    }
  }

  return (
    <div className="page-content">
      <div className="page-heading"><div><h1>Registration Requests</h1><p>Review pending student and lecturer registrations.</p></div></div>
      {error && <p className="login-message" role="alert">{error}</p>}
      {message && <p className="success-message" role="status">{message}</p>}
      {loading ? (
        <p>Loading registrations...</p>
      ) : registrations.length === 0 ? (
        <p className="empty-message">No pending registration requests.</p>
      ) : (
        <div className="request-list">
          {registrations.map((registration) => (
            <div className="request-card" key={registration.id}>
              <div className="request-card-header"><div><h3>{registration.name}</h3><p>{registration.email}</p></div><span className="status-badge status-pending">Pending</span></div>
              <div className="request-details">
                <p><strong>Requested role:</strong> {registration.role}</p>
                <p><strong>Organization:</strong> {[registration.university?.name, registration.faculty?.name, registration.department?.name].filter(Boolean).join(" / ")}</p>
                <p><strong>Submitted:</strong> {new Date(registration.createdAt).toLocaleString()}</p>
              </div>
              <div className="request-actions">
                <button className="approve-button" type="button" onClick={() => review(registration.id, "approve")}>Approve</button>
                <button className="reject-button" type="button" onClick={() => review(registration.id, "reject")}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
