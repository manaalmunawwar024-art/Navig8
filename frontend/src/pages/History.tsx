
import { useState } from "react";

type HistoryRecord = {
  id: string;
  activity: string;
  description: string;
  performedBy: string;
  date: string;
  type: "Booking" | "Issue" | "Maintenance" | "Access";
};

function History() {
  const [filter, setFilter] = useState("All");

  const historyRecords: HistoryRecord[] = [
    {
      id: "HIS-1001",
      activity: "Booking Request Submitted",
      description: "Requested access to Computer Laboratory.",
      performedBy: "Manaal Munawwar",
      date: "2026-11-04",
      type: "Booking",
    },
    {
      id: "HIS-1002",
      activity: "Booking Approved",
      description: "Projector booking request was approved.",
      performedBy: "University Admin",
      date: "2026-11-03",
      type: "Access",
    },
    {
      id: "HIS-1003",
      activity: "Issue Reported",
      description: "Reported a faulty keyboard in Computer Laboratory.",
      performedBy: "Manaal Munawwar",
      date: "2026-11-03",
      type: "Issue",
    },
    {
      id: "HIS-1004",
      activity: "Maintenance Started",
      description: "Projector power connection inspection started.",
      performedBy: "Technical Support",
      date: "2026-11-05",
      type: "Maintenance",
    },
    {
      id: "HIS-1005",
      activity: "Booking Request Submitted",
      description: "Requested access to Lecture Hall A.",
      performedBy: "Ahmed Silva",
      date: "2026-11-02",
      type: "Booking",
    },
  ];

  const filteredRecords =
    filter === "All"
      ? historyRecords
      : historyRecords.filter((record) => record.type === filter);

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Activity History</h1>
          <p>View previous activities and actions within the platform.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Activities</h3>
          <h2>{historyRecords.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Bookings</h3>
          <h2>
            {historyRecords.filter((r) => r.type === "Booking").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Issues</h3>
          <h2>
            {historyRecords.filter((r) => r.type === "Issue").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Maintenance</h3>
          <h2>
            {historyRecords.filter((r) => r.type === "Maintenance").length}
          </h2>
        </div>
      </div>

      <div className="content-card">
        <div className="section-header">
          <div>
            <h2>Activity Records</h2>
            <p>A record of activities performed in the platform.</p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Activities</option>
            <option value="Booking">Bookings</option>
            <option value="Issue">Issues</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Access">Access</option>
          </select>
        </div>

        {filteredRecords.length === 0 ? (
          <p className="empty-message">No activity records found.</p>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Activity ID</th>
                  <th>Activity</th>
                  <th>Description</th>
                  <th>Performed By</th>
                  <th>Date</th>
                  <th>Category</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>{record.activity}</td>
                    <td>{record.description}</td>
                    <td>{record.performedBy}</td>
                    <td>{record.date}</td>
                    <td>
                      <span className="status-badge">
                        {record.type}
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

export default History;
