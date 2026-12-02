
import { useState } from "react";

type Request = {
  id: string;
  user: string;
  resource: string;
  department: string;
  date: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
};

function AdminRequests() {
  const [requests, setRequests] = useState<Request[]>([
    {
      id: "REQ-1001",
      user: "Manaal Munawwar",
      resource: "Computer Laboratory",
      department: "Computer Science",
      date: "2026-11-08",
      reason: "For a programming practical session.",
      status: "Pending",
    },
    {
      id: "REQ-1002",
      user: "Ahmed Silva",
      resource: "Lecture Hall A",
      department: "Engineering",
      date: "2026-11-12",
      reason: "For a student group presentation.",
      status: "Pending",
    },
    {
      id: "REQ-1003",
      user: "Sarah Perera",
      resource: "Projector",
      department: "Electrical Engineering",
      date: "2026-11-10",
      reason: "For a classroom presentation.",
      status: "Approved",
    },
  ]);

  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");

  function updateRequest(id: string, status: "Approved" | "Rejected") {
    setRequests((previousRequests) =>
      previousRequests.map((request) =>
        request.id === id && request.status === "Pending"
          ? { ...request, status }
          : request
      )
    );

    setMessage(`Request ${id} has been ${status.toLowerCase()}.`);
  }

  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter((request) => request.status === filter);

  function getStatusClass(status: Request["status"]) {
    return `status-badge status-${status.toLowerCase()}`;
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Admin Requests</h1>
          <p>Review and manage resource access requests.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Requests</h3>
          <h2>{requests.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Requests</h3>
          <h2>
            {requests.filter((r) => r.status === "Pending").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Approved Requests</h3>
          <h2>
            {requests.filter((r) => r.status === "Approved").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Rejected Requests</h3>
          <h2>
            {requests.filter((r) => r.status === "Rejected").length}
          </h2>
        </div>
      </div>

      <div className="content-card">
        <div className="section-header">
          <div>
            <h2>Resource Access Requests</h2>
            <p>Review the details before making a decision.</p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Requests</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}

        {filteredRequests.length === 0 ? (
          <p className="empty-message">No requests found.</p>
        ) : (
          <div className="request-list">
            {filteredRequests.map((request) => (
              <div className="request-card" key={request.id}>
                <div className="request-card-header">
                  <div>
                    <h3>{request.resource}</h3>
                    <p>{request.id}</p>
                  </div>

                  <span className={getStatusClass(request.status)}>
                    {request.status}
                  </span>
                </div>

                <div className="request-details">
                  <p><strong>Requested by:</strong> {request.user}</p>
                  <p><strong>Department:</strong> {request.department}</p>
                  <p><strong>Required date:</strong> {request.date}</p>
                  <p><strong>Reason:</strong> {request.reason}</p>
                </div>

                {request.status === "Pending" && (
                  <div className="request-actions">
                    <button
                      className="approve-button"
                      onClick={() => updateRequest(request.id, "Approved")}
                    >
                      Approve
                    </button>

                    <button
                      className="reject-button"
                      onClick={() => updateRequest(request.id, "Rejected")}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminRequests;
