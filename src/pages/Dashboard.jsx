import { useAuth } from "../auth/AuthContext";
import { decodeToken } from "../auth/mockJwt";

export default function Dashboard() {
  const { user, token } = useAuth();
  const payload = decodeToken(token);

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <p>Welcome, {user.name}. You're logged in as a {user.role}.</p>

      <h3>Decoded token payload</h3>
      <pre className="token-box">{JSON.stringify(payload, null, 2)}</pre>

      <h3>Raw token (stored in localStorage)</h3>
      <pre className="token-box token-raw">{token}</pre>
    </div>
  );
}
