
import { useState } from "react";

const resources = [
  {
    id: "RES001",
    name: "Computer Laboratory",
    category: "Laboratory",
    location: "Faculty of Computing",
    description: "Computer laboratory equipped with workstations for practical sessions and student projects.",
    status: "Available",
    owner: "Department of Computer Science",
    capacity: "40 Students",
  },
  {
    id: "RES002",
    name: "Lecture Hall A",
    category: "Lecture Hall",
    location: "Main Campus",
    description: "Lecture hall suitable for lectures, presentations and academic events.",
    status: "Available",
    owner: "Faculty Administration",
    capacity: "150 Students",
  },
  {
    id: "RES003",
    name: "Projector",
    category: "Equipment",
    location: "Engineering Faculty",
    description: "Portable multimedia projector available for academic presentations.",
    status: "Available",
    owner: "Department Administration",
    capacity: "Portable Equipment",
  },
  {
    id: "RES004",
    name: "Research Laboratory",
    category: "Laboratory",
    location: "Faculty of Science",
    description: "Specialized laboratory used for research and experimental activities.",
    status: "Maintenance",
    owner: "Research Department",
    capacity: "20 Students",
  },
  {
    id: "RES005",
    name: "CNC Machine",
    category: "Equipment",
    location: "Mechanical Engineering Department",
    description: "Computer Numerical Control machine used for manufacturing and engineering practical work.",
    status: "Available",
    owner: "Mechanical Engineering Department",
    capacity: "Restricted Access",
  },
  {
    id: "RES006",
    name: "Main Auditorium",
    category: "Facility",
    location: "University Campus",
    description: "Shared auditorium for university events, seminars and presentations.",
    status: "Unavailable",
    owner: "University Administration",
    capacity: "300 People",
  },
];

const categories = [
  "All Categories",
  "Laboratory",
  "Lecture Hall",
  "Equipment",
  "Facility",
];

function Resources() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All");
  const [selectedResource, setSelectedResource] = useState<
    (typeof resources)[number] | null
  >(null);

  const [requestReason, setRequestReason] = useState("");
  const [requestDate, setRequestDate] = useState("");
  const [message, setMessage] = useState("");

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      `${resource.name} ${resource.category} ${resource.location} ${resource.owner}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All Categories" ||
      resource.category === category;

    const matchesStatus =
      status === "All" || resource.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  function handleRequest() {
    if (!requestReason.trim()) {
      setMessage("Please provide a reason for requesting this resource.");
      return;
    }

    setMessage(
      `Your demo access request for ${selectedResource?.name} has been submitted.`
    );

    setSelectedResource(null);
    setRequestReason("");
    setRequestDate("");
  }

  return (
    <div>
      <section className="welcome-banner">
        <div>
          <h2>Resource Discovery</h2>
          <p>
            Find university laboratories, equipment, facilities
            and other resources.
          </p>
        </div>
        <div className="welcome-icon">🏛️</div>
      </section>

      {/* Search and filters */}
      <section style={{ marginBottom: 25 }}>
        <h2 className="section-heading">Find Resources</h2>

        <input
          className="search-box"
          type="search"
          placeholder="Search by name, category, location or owner..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{ maxWidth: "100%", marginBottom: 16 }}
        />

        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            style={{
              padding: 12,
              border: "1px solid #dce3ee",
              borderRadius: 9,
              background: "#ffffff",
              font: "inherit",
            }}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            style={{
              padding: 12,
              border: "1px solid #dce3ee",
              borderRadius: 9,
              background: "#ffffff",
              font: "inherit",
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Unavailable">Unavailable</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All Categories");
              setStatus("All");
            }}
            style={{ background: "#64748b" }}
          >
            Clear Filters
          </button>
        </div>
      </section>

      {/* Resource count */}
      <div style={{ marginBottom: 18 }}>
        <h2 className="section-heading">
          Available University Resources
        </h2>

        <p style={{ color: "#71809a", fontSize: 13 }}>
          Showing {filteredResources.length} of {resources.length} resources
        </p>
      </div>

      {/* Resource details */}
      {selectedResource && (
        <section
          className="resource-card"
          style={{ marginBottom: 24 }}
        >
          <h2>{selectedResource.name}</h2>

          <p>{selectedResource.description}</p>

          <p>
            <strong>Resource ID:</strong> {selectedResource.id}
          </p>

          <p>
            <strong>Category:</strong> {selectedResource.category}
          </p>

          <p>
            <strong>Location:</strong> {selectedResource.location}
          </p>

          <p>
            <strong>Responsible Unit:</strong> {selectedResource.owner}
          </p>

          <p>
            <strong>Capacity / Type:</strong> {selectedResource.capacity}
          </p>

          <p>
            <strong>Status:</strong> {selectedResource.status}
          </p>

          {selectedResource.status === "Available" ? (
            <>
              <h3 style={{ marginTop: 24 }}>Request Access</h3>

              <label
                htmlFor="resource-date"
                style={{ display: "block", marginBottom: 8 }}
              >
                Requested Date
              </label>

              <input
                id="resource-date"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={requestDate}
                onChange={(event) => setRequestDate(event.target.value)}
                style={{
                  display: "block",
                  width: "100%",
                  padding: 12,
                  marginBottom: 16,
                  border: "1px solid #dce3ee",
                  borderRadius: 8,
                }}
              />

              <label
                htmlFor="resource-reason"
                style={{ display: "block", marginBottom: 8 }}
              >
                Reason for Access
              </label>

              <textarea
                id="resource-reason"
                rows={4}
                placeholder="Explain why you need this resource..."
                value={requestReason}
                onChange={(event) =>
                  setRequestReason(event.target.value)
                }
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

              <button
                className="primary-button"
                onClick={handleRequest}
              >
                Submit Access Request
              </button>
            </>
          ) : (
            <p style={{ color: "#b45309", fontWeight: 600 }}>
              This resource is currently unavailable for requests.
            </p>
          )}

          <button
            type="button"
            onClick={() => {
              setSelectedResource(null);
              setMessage("");
            }}
            style={{
              marginLeft: 10,
              background: "#64748b",
            }}
          >
            Close Details
          </button>
        </section>
      )}

      {/* Resource cards */}
      {filteredResources.length > 0 ? (
        <div className="resource-grid">
          {filteredResources.map((resource) => (
            <article className="resource-card" key={resource.id}>
              <div className="stat-icon">
                {resource.category === "Laboratory"
                  ? "🔬"
                  : resource.category === "Equipment"
                    ? "⚙️"
                    : resource.category === "Lecture Hall"
                      ? "🎓"
                      : "🏛️"}
              </div>

              <h3>{resource.name}</h3>

              <p>{resource.category}</p>

              <p>{resource.location}</p>

              <span
                className="resource-tag"
                style={
                  resource.status === "Available"
                    ? {
                        background: "#e7f8ee",
                        color: "#187747",
                      }
                    : {
                        background: "#fff0d8",
                        color: "#9a5a00",
                      }
                }
              >
                {resource.status}
              </span>

              <div style={{ marginTop: 16 }}>
                <button
                  className="primary-button"
                  onClick={() => {
                    setSelectedResource(resource);
                    setRequestReason("");
                    setRequestDate("");
                    setMessage("");
                  }}
                >
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No resources found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}

      {message && (
        <p className="auth-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}

export default Resources;
