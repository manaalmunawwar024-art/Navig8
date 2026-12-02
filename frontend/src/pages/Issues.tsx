
import { useState, type FormEvent } from "react";

type Issue = {
  id: string;
  resource: string;
  title: string;
  description: string;
  reportedOn: string;
  status: "Open" | "In Progress" | "Resolved";
};

function Issues() {
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: "ISS-1001",
      resource: "Projector",
      title: "Projector not turning on",
      description: "The projector does not power on when connected.",
      reportedOn: "2026-11-02",
      status: "Open",
    },
    {
      id: "ISS-1002",
      resource: "Computer Laboratory",
      title: "Faulty keyboard",
      description: "One of the laboratory computers has a faulty keyboard.",
      reportedOn: "2026-11-03",
      status: "In Progress",
    },
    {
      id: "ISS-1003",
      resource: "Lecture Hall A",
      title: "Air conditioning problem",
      description: "The air conditioning system needs inspection.",
      reportedOn: "2026-11-04",
      status: "Resolved",
    },
  ]);

  const [resource, setResource] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newIssue: Issue = {
      id: `ISS-${1001 + issues.length}`,
      resource,
      title,
      description,
      reportedOn: new Date().toISOString().split("T")[0],
      status: "Open",
    };

    setIssues((previousIssues) => [newIssue, ...previousIssues]);

    setResource("");
    setTitle("");
    setDescription("");
    setMessage("Your issue has been reported successfully.");
  }

  function getStatusClass(status: Issue["status"]) {
    return `status-badge status-${status.toLowerCase().replace(" ", "-")}`;
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Issues & Faults</h1>
          <p>Report resource problems and track their progress.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Issues</h3>
          <h2>{issues.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Open</h3>
          <h2>
            {issues.filter((issue) => issue.status === "Open").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <h2>
            {issues.filter((issue) => issue.status === "In Progress").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Resolved</h3>
          <h2>
            {issues.filter((issue) => issue.status === "Resolved").length}
          </h2>
        </div>
      </div>

      <div className="content-card">
        <h2>Report a New Issue</h2>
        <p>Provide the details of the problem you have experienced.</p>

        <form className="issue-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="issue-resource">Resource</label>
            <select
              id="issue-resource"
              value={resource}
              onChange={(event) => setResource(event.target.value)}
              required
            >
              <option value="">Select a resource</option>
              <option value="Computer Laboratory">Computer Laboratory</option>
              <option value="Lecture Hall A">Lecture Hall A</option>
              <option value="Projector">Projector</option>
              <option value="Research Laboratory">Research Laboratory</option>
              <option value="CNC Machine">CNC Machine</option>
              <option value="Main Auditorium">Main Auditorium</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="issue-title">Issue Title</label>
            <input
              id="issue-title"
              type="text"
              placeholder="Enter a short title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="issue-description">Description</label>
            <textarea
              id="issue-description"
              rows={4}
              placeholder="Describe the problem..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="primary-button">
            Submit Issue
          </button>
        </form>

        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}
      </div>

      <div className="content-card">
        <div className="section-header">
          <div>
            <h2>Reported Issues</h2>
            <p>View the current status of reported problems.</p>
          </div>
        </div>

        {issues.length === 0 ? (
          <p className="empty-message">No issues have been reported.</p>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Issue ID</th>
                  <th>Resource</th>
                  <th>Issue</th>
                  <th>Description</th>
                  <th>Reported On</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {issues.map((issue) => (
                  <tr key={issue.id}>
                    <td>{issue.id}</td>
                    <td>{issue.resource}</td>
                    <td>{issue.title}</td>
                    <td>{issue.description}</td>
                    <td>{issue.reportedOn}</td>
                    <td>
                      <span className={getStatusClass(issue.status)}>
                        {issue.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Issues;
