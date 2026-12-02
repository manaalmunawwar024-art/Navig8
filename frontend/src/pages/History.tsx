import { useEffect, useState } from "react";
import { api } from "../lib/api";

type AuditEvent = {
  id: number;
  action: string;
  entityType: string;
  entityId: number;
  details: unknown;
  createdAt: string;
  actorUser: { id: number; name: string; role: string } | null;
  targetUser: { id: number; name: string; role: string } | null;
};

type AuditPage = {
  events: AuditEvent[];
  total: number;
  page: number;
  totalPages: number;
};

export default function History() {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api<AuditPage>(`/api/v1/audit?page=${page}&limit=20`)
      .then((payload) => {
        if (!active) return;
        setEvents(payload.events);
        setTotal(payload.total);
        setTotalPages(payload.totalPages);
        setError("");
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Unable to load audit history");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [page]);

  return (
    <div className="page-content">
      <div className="page-heading"><div><h1>Activity History</h1><p>Administrative actions and resource lifecycle events.</p></div></div>
      {error && <p className="login-message" role="alert">{error}</p>}
      {loading ? (
        <p>Loading audit history...</p>
      ) : events.length === 0 ? (
        <p className="empty-message">No audit activity is available for your organizational scope.</p>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead><tr><th>ID</th><th>Action</th><th>Entity</th><th>Actor</th><th>Target</th><th>Details</th><th>Date</th></tr></thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id}>
                  <td>{event.id}</td>
                  <td>{event.action}</td>
                  <td>{event.entityType} #{event.entityId}</td>
                  <td>{event.actorUser?.name || "Unknown"}</td>
                  <td>{event.targetUser?.name || "—"}</td>
                  <td>{typeof event.details === "object" ? JSON.stringify(event.details) : "—"}</td>
                  <td>{new Date(event.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!loading && totalPages > 0 && (
        <div className="audit-pagination" aria-label="Audit history pagination">
          <span>Page {page} of {totalPages} · {total} events</span>
          <div>
            <button type="button" disabled={page <= 1} onClick={() => { setLoading(true); setPage((current) => current - 1); }}>Previous</button>
            <button type="button" disabled={page >= totalPages} onClick={() => { setLoading(true); setPage((current) => current + 1); }}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
