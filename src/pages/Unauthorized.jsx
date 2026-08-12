import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="page">
      <h2>Unauthorized</h2>
      <p>You're logged in, but your role doesn't have access to this page.</p>
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}
