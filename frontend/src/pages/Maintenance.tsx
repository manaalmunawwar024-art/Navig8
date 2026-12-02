
import { useState } from "react";

type MaintenanceRecord = {
  id: string;
  resource: string;
  task: string;
  assignedTo: string;
  scheduledDate: string;
  status: "Scheduled" | "In Progress" | "Completed";
};

function Maintenance() {
  const [records, setRecords] = useState<MaintenanceRecord[]>([
    {
      id: "MNT-1001",
      resource: "Computer Laboratory",
      task: "Check computers and replace faulty keyboards",
      assignedTo: "IT Support Team",
      scheduledDate: "2026-11-08",
      status: "Scheduled",
    },
    {
      id: "MNT-1002",
      resource: "Projector",
      task: "Inspect projector power connection",
      assignedTo: "Technical Support",
      scheduledDate: "2026-11-05",
      status: "In Progress",
    },
    {
      id: "MNT-1003",
      resource: "Lecture Hall A",
      task: "Air conditioning system inspection",
      assignedTo: "Maintenance Team",
      scheduledDate: "2026-11-03",
      status: "Completed",
    },
  ]);

  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");

  function updateStatus(
    id: string,
    status: MaintenanceRecord["status"]
  ) {
    setRecords((previousRecords) =>
      previousRecords.map((record) =>
        record.id === id ? { ...record, status } : record
      )
    );

    setMessage(`Maintenance record ${id} updated successfully.`);
  }

  const filteredRecords =
    filter === "All"
      ? records
      : records.filter((record) => record.status === filter);

  function getStatusClass(status: MaintenanceRecord["status"]) {
    return `status-badge status-${status.toLowerCase().replace(" ", "-")}`;
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Maintenance</h1>
          <p>Monitor and manage resource maintenance activities.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{records.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Scheduled</h3>
          <h2>
            {records.filter((r) => r.status === "Scheduled").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <h2>
            {records.filter((r) => r.status === "In Progress").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <h2>
            {records.filter((r) => r.status === "Completed").length}
          </h2>
        </div>
      </div>

      <div className="content-card">
        <div className="section-header">
          <div>
            <h2>Maintenance Records</h2>
            <p>View the maintenance activities for university resources.</p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Scheduled">Scheduled</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}

        {filteredRecords.length === 0 ? (
          <p className="empty-message">No maintenance records found.</p>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Maintenance ID</th>
                  <th>Resource</th>
                  <th>Task</th>
                  <th>Assigned To</th>
                  <th>Scheduled Date</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>{record.resource}</td>
                    <td>{record.task}</td>
                    <td>{record.assignedTo}</td>
                    <td>{record.scheduledDate}</td>
                    <td>
                      <span className={getStatusClass(record.status)}>
                        {record.status}
                      </span>
                    </td>
                    <td>
                      <select
                        value={record.status}
                        onChange={(event) =>
                          updateStatus(
                            record.id,
                            event.target.value as MaintenanceRecord["status"]
                          )
                        }
                        aria-label={`Update status for ${record.id}`}
                      >
                        <option value="Scheduled">Scheduled</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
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

export default Maintenance;
