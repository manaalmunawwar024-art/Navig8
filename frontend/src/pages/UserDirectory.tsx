import { useEffect, useState } from "react";
import { api } from "../lib/api";

type UserRecord = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  universityId: number | null;
  facultyId: number | null;
  departmentId: number | null;
  createdAt: string;
  university: { name: string } | null;
  faculty: { name: string } | null;
  department: { name: string } | null;
};

export default function UserDirectory() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ users: UserRecord[] }>("/api/v1/users")
      .then((payload) => setUsers(payload.users))
      .catch((err) => setError(err instanceof Error ? err.message : "Unable to load platform users."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-content">
      <div className="page-heading"><div><h1>Platform Users</h1><p>Accounts and organizational assignments across Navig8.</p></div></div>
      {error && <p className="login-message" role="alert">{error}</p>}
      {loading ? <p>Loading user directory...</p> : users.length === 0 ? (
        <p className="empty-message">No users are registered.</p>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Organization</th><th>Created</th></tr></thead>
            <tbody>{users.map((account) => (
              <tr key={account.id}>
                <td>{account.name}</td>
                <td>{account.email}</td>
                <td>{account.role.replaceAll("_", " ")}</td>
                <td>{account.status}</td>
                <td>{[account.university?.name, account.faculty?.name, account.department?.name].filter(Boolean).join(" / ") || "Platform-wide"}</td>
                <td>{new Date(account.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
