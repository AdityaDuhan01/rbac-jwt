import { MOCK_USERS } from "../auth/mockUsers";

export default function AdminPanel() {
  return (
    <div className="page">
      <h2>Admin Panel</h2>
      <p>This route is restricted to the "admin" role via ProtectedRoute.</p>
      <h3>User directory</h3>
      <table className="user-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_USERS.map((u) => (
            <tr key={u.username}>
              <td>{u.username}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
