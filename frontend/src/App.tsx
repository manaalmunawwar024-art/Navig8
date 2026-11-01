
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import "./App.css";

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

const navigation = [
  "Dashboard",
  "Resources",
  "Bookings",
  "Admin Requests",
  "Issues & Faults",
  "Maintenance",
  "History",
  "Settings",
];

const demoBookings = [
  {
    id: "BK-1001",
    resource: "Computer Laboratory",
    date: "2026-10-28",
    status: "Pending",
  },
  {
    id: "BK-1002",
    resource: "Projector",
    date: "2026-10-30",
    status: "Approved",
  },
  {
    id: "BK-1003",
    resource: "Lecture Hall A",
    date: "2026-11-02",
    status: "Pending",
  },
];

const demoIssues = [
  {
    resource: "Projector",
    issue: "Projector is not turning on",
    status: "Open",
  },
  {
    resource: "Computer Laboratory",
    issue: "Computer workstation has a faulty keyboard",
    status: "In Progress",
  },
  {
    resource: "Lecture Hall A",
    issue: "Air conditioning needs inspection",
    status: "Resolved",
  },
];
function Dashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [selectedResource, setSelectedResource] = useState<string | null>(null);
  const [requestReason, setRequestReason] = useState("");
  const [requestDate, setRequestDate] = useState("");
  const [faultResource, setFaultResource] = useState("");
  const [faultDescription, setFaultDescription] = useState("");
  const [reportedIssues, setReportedIssues] = useState(demoIssues);
  const [bookings, setBookings] = useState(demoBookings);

  const filteredResources = resources.filter((resource) =>
    `${resource.name} ${resource.category} ${resource.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  function handleCancelBooking(index: number) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) {
      return;
    }

    setBookings((previousBookings) =>
      previousBookings.filter((_, i) => i !== index)
    );
  }

function handleApproveBooking(bookingId: string) {
  setBookings((previousBookings) =>
    previousBookings.map((booking) =>
      booking.id === bookingId
        ? { ...booking, status: "Approved" }
        : booking
    )
  );
}

function handleRejectBooking(bookingId: string) {
  setBookings((previousBookings) =>
    previousBookings.map((booking) =>
      booking.id === bookingId
        ? { ...booking, status: "Rejected" }
        : booking
    )
  );
}

  
function handleSubmitRequest() {
  if (!requestReason.trim()) {
    alert("Please enter a reason for your request.");
    return;
  }

  setBookings((previousBookings) => [
    {
      id: `BK-${Date.now()}`,
      resource: selectedResource!,
      date: requestDate || "Not selected",
      status: "Pending",
    },
    ...previousBookings,
  ]);

  alert(
    `Demo request submitted for ${selectedResource}.\nReason: ${requestReason}\nRequested date: ${requestDate || "Not selected"}`,
  );

  setSelectedResource(null);
  setRequestReason("");
  setRequestDate("");
}

  function handleSubmitFault() {
  if (!faultResource) {
    alert("Please select a resource.");
    return;
  }

  if (!faultDescription.trim()) {
    alert("Please describe the fault.");
    return;
  }

  const newIssue = {
    resource: faultResource,
    issue: faultDescription.trim(),
    status: "Open",
  };

  setReportedIssues((previousIssues) => [
    newIssue,
    ...previousIssues,
  ]);

  setFaultResource("");
  setFaultDescription("");

  alert("Fault report submitted successfully!");
  }
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">N</div>
          <div>
            <div className="brand-name">Navig8 Core</div>
            <div className="brand-subtitle">Resource Management</div>
          </div>
        </div>

        <p className="nav-label">Workspace</p>

        <nav className="nav-list">
          {navigation.map((item) => (
            <button
              key={item}
              className={`nav-item ${activePage === item ? "active" : ""}`}
              onClick={() => {
                setActivePage(item);
                setSelectedResource(null);
              }}
            >
              <span>
                {item === "Dashboard"
                  ? "▦"
                  : item === "Resources"
                    ? "▤"
                    : item === "Bookings"
                      ? "▣"
                      : item === "Issues & Faults"
                        ? "⚠"
                        : item === "Maintenance"
                          ? "⚙"
                          : item === "History"
                            ? "◷"
                            : "☷"}
              </span>
              {item}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: 36, padding: "0 10px" }}>
          <p className="nav-label">Your institution</p>
          <p style={{ color: "#d5def2", fontSize: 13 }}>
            University Workspace
          </p>
          <p style={{ color: "#9eadd0", fontSize: 12 }}>
            Demo environment
          </p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="page-eyebrow">
              University Workspace / {activePage}
            </p>
            <h1 className="page-title">{activePage}</h1>
          </div>

          <div className="user-profile">
            <div className="avatar">S</div>
            <div>
              <div className="user-name">Student User</div>
              <div className="user-role">Student</div>
            </div>
          </div>
        </header>

        {activePage === "Dashboard" ? (
          <>
            {selectedResource && (
              <section className="welcome-banner">
                <div style={{ width: "100%" }}>
                  <h2>Request Access</h2>
                  <p>
                    Selected resource: <strong>{selectedResource}</strong>
                  </p>
                  <p>Tell us why you need this resource.</p>

                  <label
                    style={{
                      display: "block",
                      fontSize: 14,
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    Requested date
                  </label>

                  <input
                    type="date"
                    value={requestDate}
                    onChange={(event) => setRequestDate(event.target.value)}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: 12,
                      border: "1px solid #dce3ee",
                      borderRadius: 8,
                      font: "inherit",
                      marginBottom: 16,
                      background: "#ffffff",
                    }}
                  />

                  <textarea
                    placeholder="Enter your reason for requesting access..."
                    rows={4}
                    value={requestReason}
                    onChange={(event) => setRequestReason(event.target.value)}
                    style={{
                      width: "100%",
                      padding: 12,
                      border: "1px solid #dce3ee",
                      borderRadius: 8,
                      font: "inherit",
                      marginBottom: 16,
                    }}
                  />

                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <button onClick={handleSubmitRequest}>
                      Submit Request
                    </button>

                    <button
                      onClick={() => {
                        setSelectedResource(null);
                        setRequestReason("");
                        setRequestDate("");
                      }}
                      style={{ background: "#64748b" }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </section>
            )}

            <section className="welcome-banner">
              <div>
                <h2>Welcome to Navig8 Core 👋</h2>
                <p>
                  Discover university resources and manage your requests
                  from one place.
                </p>
              </div>
              <div className="welcome-icon">🏛️</div>
            </section>

            <h2 className="section-heading">Overview</h2>

            <section className="stats-grid">
              <article className="stat-card">
                <div className="stat-icon">▤</div>
                <div className="stat-label">Total resources</div>
                <div className="stat-value">
                  {resources.length.toString().padStart(2, "0")}
                </div>
                <div className="stat-note">Across your institution</div>
              </article>

              <article className="stat-card">
                <div className="stat-icon">▣</div>
                <div className="stat-label">My bookings</div>
                <div className="stat-value">
                  {bookings.length.toString().padStart(2, "0")}
                </div>
                <div className="stat-note">Your current bookings</div>
              </article>

              <article className="stat-card">
                <div className="stat-icon">⚠</div>
                <div className="stat-label">Open issues</div>
                <div className="stat-value">
                  {reportedIssues.filter((issue) => issue.status !== "Resolved").length.toString().padStart(2, "0")}
                </div>
                <div className="stat-note">Unresolved issues</div>
              </article>
            </section>

            <section style={{ marginBottom: 30 }}>
              <h2 className="section-heading">Find a resource</h2>
              <input
                className="search-box"
                type="search"
                placeholder="Search labs, equipment, halls..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </section>

            <section>
              <h2 className="section-heading">University resources</h2>

              {filteredResources.length > 0 ? (
                <div className="resource-grid">
                  {filteredResources.map((resource) => (
                    <article className="resource-card" key={resource.name}>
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
                  No resources match your search. Try another keyword.
                </div>
              )}
            </section>
          </>
        ) : activePage === "Resources" ? (
          <section>
            <h2 className="section-heading">University Resources</h2>
            <p>Search for resources available in your institution.</p>

            <input
              className="search-box"
              type="search"
              placeholder="Search labs, equipment, halls..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <div className="resource-grid" style={{ marginTop: 20 }}>
              {filteredResources.map((resource) => (
                <article className="resource-card" key={resource.name}>
                  <h3>{resource.name}</h3>
                  <p>
                    {resource.category} · {resource.location}
                  </p>
                  <span className="resource-tag">{resource.status}</span>
                  <div>
                    <button
                      className="primary-button"
                      style={{ marginTop: 16 }}
                      disabled={resource.status === "Maintenance"}
                      onClick={() => {
                        setActivePage("Dashboard");
                        setSelectedResource(resource.name);
                        setRequestReason("");
                        setRequestDate("");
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
          </section>
        ) : activePage === "Bookings" ? (
          <section>
            <h2 className="section-heading">My Bookings</h2>
            <p>View the status of your resource requests.</p>

            <div className="resource-grid">
              
            {bookings.length === 0 ? (
              <div className="empty-state">
                <h3>No bookings yet</h3>
                <p>Your access requests will appear here once you submit them.</p>
              </div>
            ) : (
              bookings.map((booking, index) => (
              <article
                className="resource-card"
                key={`${booking.resource}-${index}`}
              >
                <h3>{booking.resource}</h3>
                <p>Booking Reference: {String(booking.id ?? "MISSING ID")}</p>
                <p>Requested date: {booking.date}</p>

                <span
                  className="resource-tag"
                  style={
                    booking.status === "Approved"
                    ? {
                        background: "#e7f8ee",
                        color: "#187747",
                      }
                    : booking.status === "Rejected"
                      ? {
                          background: "#fee2e2",
                          color: "#b91c1c",
                        }
                      : {
                          background: "#fff0d8",
                          color: "#9a5a00",
                        }
                  }
                >
                  {booking.status}
                </span>

                {booking.status === "Pending" && (
                  <button
                    className="primary-button"
                    onClick={() => handleCancelBooking(index)}
                    style={{ backgroundColor: "#dc2626", marginTop: 12 }}
                  >
                    Cancel Booking
                  </button>
                )}
              </article>
              ))
            )}

            </div>
          </section>
        ) : activePage === "Issues & Faults" ? (
          <section>
          <section className="resource-card" style={{ marginBottom: 24 }}>
            <h2 className="section-heading">Report a Fault</h2>
            <p>Tell us which university resource has a problem.</p>

            <label
              htmlFor="fault-resource"
              style={{ display: "block", marginBottom: 8, fontWeight: 600 }}
          >
          Select resource
          </label>

          <select
            id="fault-resource"
            value={faultResource}
            onChange={(event) => setFaultResource(event.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: 12,
              marginBottom: 16,
              border: "1px solid #dce3ee",
              borderRadius: 8,
              font: "inherit",
              background: "#ffffff",
            }}
          >
            <option value="">Choose a resource</option>
            {resources.map((resource) => (
              <option key={resource.name} value={resource.name}>
                {resource.name}
              </option>
            ))}
          </select>

          <label
            htmlFor="fault-description"
            style={{ display: "block", marginBottom: 8, fontWeight: 600 }}
          >
            Describe the fault
          </label>

          <textarea
            id="fault-description"
            rows={4}
            placeholder="Describe the problem you noticed..."
            value={faultDescription}
            onChange={(event) => setFaultDescription(event.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: 12,
              marginBottom: 16,
              border: "1px solid #dce3ee",
              borderRadius: 8,
              font: "inherit",
            }}
          />

          <button className="primary-button" onClick={handleSubmitFault}>
            Submit Fault Report
          </button>
        </section>
            <h2 className="section-heading">Reported Issues & Faults</h2>
            <p>
              View example fault reports for university resources. These are
              demo reports and are not saved to a database.
            </p>

            <div className="resource-grid">
              {reportedIssues.map((item, index) => (
                <article
                  className="resource-card"
                  key={`${item.resource}-${index}`}
                >
                  <div className="stat-icon">⚠</div>
                  <h3>{item.resource}</h3>
                  <p>{item.issue}</p>

                  <span
                    className="resource-tag"
                    style={
                      item.status === "Resolved"
                        ? {
                            background: "#e7f8ee",
                            color: "#187747",
                          }
                        : item.status === "In Progress"
                          ? {
                              background: "#e8efff",
                              color: "#2448d8",
                            }
                          : {
                              background: "#fff0d8",
                              color: "#9a5a00",
                            }
                    }
                  >
                    {item.status}
                  </span>
                </article>
              ))}
            </div>
          </section>
        
) : activePage === "Admin Requests" ? (
  <section>
    <h2 className="section-heading">
      Department Admin - Booking Requests
    </h2>

    <p>Review and manage pending resource booking requests.</p>

    <div className="resource-grid">
      {bookings.filter((booking) => booking.status === "Pending").length === 0 ? (
        <div className="empty-state">
          <h3>No pending requests</h3>
          <p>All booking requests have been reviewed.</p>
        </div>
      ) : (
        bookings
          .filter((booking) => booking.status === "Pending")
          .map((booking) => (
            <article className="resource-card" key={booking.id}>
              <h3>{booking.resource}</h3>
              <p>Booking Reference: {booking.id}</p>
              <p>Requested date: {booking.date}</p>

              <span
                className="resource-tag"
                style={{ background: "#fff0d8", color: "#9a5a00" }}
              >
                Pending
              </span>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
                <button
                  className="primary-button"
                  style={{ backgroundColor: "#15803d" }}
                  onClick={() => handleApproveBooking(booking.id)}
                >
                  Approve
                </button>

                <button
                  className="primary-button"
                  style={{ backgroundColor: "#dc2626" }}
                  onClick={() => handleRejectBooking(booking.id)}
                >
                  Reject
                </button>
              </div>
            </article>
          ))
      )}
    </div>
  </section>
) : (
  <section className="welcome-banner">
    <div>
      <h2>{activePage}</h2>
      <p>
        This section is part of the dashboard prototype. We'll build
        its features in upcoming steps.
      </p>
      <button
        className="primary-button"
        onClick={() => setActivePage("Dashboard")}
        style={{ marginTop: 20 }}
      >
        Back to Dashboard
      </button>
    </div>
  </section>
)}

      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;