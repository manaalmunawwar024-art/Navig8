
import { useState } from "react";
import type { FormEvent } from "react";

const resources = [
  {
    name: "Computer Laboratory",
    category: "Laboratory",
    location: "Faculty of Computing",
    status: "Available",
  },
  {
    name: "Lecture Hall A",
    category: "Lecture Hall",
    location: "Main Campus",
    status: "Available",
  },
  {
    name: "Projector",
    category: "Equipment",
    location: "Engineering Faculty",
    status: "Available",
  },
  {
    name: "Research Laboratory",
    category: "Laboratory",
    location: "Science Faculty",
    status: "Maintenance",
  },
];

const demoBookings = [
  { id: "BK-1001", status: "Pending" },
  { id: "BK-1002", status: "Approved" },
  { id: "BK-1003", status: "Pending" },
];

const demoIssues = [
  { status: "Open" },
  { status: "In Progress" },
  { status: "Resolved" },
];

function Dashboard() {
  const [search, setSearch] = useState("");
  const [selectedResource, setSelectedResource] = useState<string | null>(null);
  const [requestReason, setRequestReason] = useState("");
  const [requestDate, setRequestDate] = useState("");
  const [message, setMessage] = useState("");

  const filteredResources = resources.filter((resource) =>
    `${resource.name} ${resource.category} ${resource.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleSubmitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!requestReason.trim()) {
      setMessage("Please enter a reason for your request.");
      return;
    }

    setMessage(
      `Demo request submitted for ${selectedResource}.`
    );

    setSelectedResource(null);
    setRequestReason("");
    setRequestDate("");
  }

  function handleCancelRequest() {
    setSelectedResource(null);
    setRequestReason("");
    setRequestDate("");
    setMessage("");
  }

  const openIssues = demoIssues.filter(
    (issue) => issue.status !== "Resolved"
  ).length;

  return (
    <div className="dashboard-page">

      {/* Request access form */}
      {selectedResource && (
        <section className="welcome-banner">
          <div style={{ width: "100%" }}>
            <h2>Request Access</h2>

            <p>
              Selected resource: <strong>{selectedResource}</strong>
            </p>

            <form onSubmit={handleSubmitRequest}>
              <label htmlFor="request-date">
                Requested date
              </label>

              <input
                id="request-date"
                type="date"
                value={requestDate}
                onChange={(event) => setRequestDate(event.target.value)}
                style={{
                  display: "block",
                  width: "100%",
                  padding: 12,
                  border: "1px solid #dce3ee",
                  borderRadius: 8,
                  marginBottom: 16,
                  background: "#ffffff",
                }}
              />

              <label htmlFor="request-reason">
                Reason for requesting access
              </label>

              <textarea
                id="request-reason"
                placeholder="Enter your reason..."
                rows={4}
                value={requestReason}
                onChange={(event) =>
                  setRequestReason(event.target.value)
                }
                required
                style={{
                  display: "block",
                  width: "100%",
                  padding: 12,
                  border: "1px solid #dce3ee",
                  borderRadius: 8,
                  marginBottom: 16,
                  font: "inherit",
                }}
              />

              <div style={{ display: "flex", gap: 12 }}>
                <button type="submit">
                  Submit Request
                </button>

                <button
                  type="button"
                  onClick={handleCancelRequest}
                  style={{ background: "#64748b" }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* Welcome section */}
      <section className="welcome-banner">
        <div>
          <h2>Welcome to Navig8 Core 👋</h2>

          <p>
            Discover university resources and manage your
            requests from one place.
          </p>
        </div>

        <div className="welcome-icon">🏛️</div>
      </section>

      {/* Overview statistics */}
      <h2 className="section-heading">Overview</h2>

      <section className="stats-grid">
        <article className="stat-card">
          <div className="stat-icon">▤</div>
          <div className="stat-label">Total resources</div>

          <div className="stat-value">
            {resources.length.toString().padStart(2, "0")}
          </div>

          <div className="stat-note">
            Across your institution
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon">▣</div>
          <div className="stat-label">My bookings</div>

          <div className="stat-value">
            {demoBookings.length.toString().padStart(2, "0")}
          </div>

          <div className="stat-note">
            Your current bookings
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon">⚠</div>
          <div className="stat-label">Open issues</div>

          <div className="stat-value">
            {openIssues.toString().padStart(2, "0")}
          </div>

          <div className="stat-note">
            Unresolved issues
          </div>
        </article>
      </section>

      {/* Resource search */}
      <section style={{ marginBottom: 30 }}>
        <h2 className="section-heading">
          Find a resource
        </h2>

        <input
          className="search-box"
          type="search"
          placeholder="Search labs, equipment, halls..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </section>

      {/* Resource cards */}
      <section>
        <h2 className="section-heading">
          University Resources
        </h2>

        {filteredResources.length > 0 ? (
          <div className="resource-grid">
            {filteredResources.map((resource) => (
              <article
                className="resource-card"
                key={resource.name}
              >
                <div className="stat-icon">▤</div>

                <h3>{resource.name}</h3>

                <p>
                  {resource.category} · {resource.location}
                </p>

                <span
                  className="resource-tag"
                  style={
                    resource.status === "Maintenance"
                      ? {
                          background: "#fff0d8",
                          color: "#9a5a00",
                        }
                      : undefined
                  }
                >
                  {resource.status}
                </span>

                <div>
                  <button
                    className="primary-button"
                    style={{ marginTop: 16 }}
                    disabled={resource.status === "Maintenance"}
                    onClick={() => {
                      setSelectedResource(resource.name);
                      setRequestReason("");
                      setRequestDate("");
                      setMessage("");
                    }}
                  >
                    {resource.status === "Maintenance"
                      ? "Unavailable"
                      : "Request Access"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No resources match your search.
            Try another keyword.
          </div>
        )}
      </section>

      {message && (
        <p className="auth-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}

export default Dashboard;
