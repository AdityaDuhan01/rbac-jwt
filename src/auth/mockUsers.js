// Stand-in for a backend user table. In a real system, credential
// checking and role assignment happen server-side.
export const MOCK_USERS = [
  { username: "admin", password: "admin123", role: "admin", name: "Aditya (Admin)" },
  { username: "editor", password: "editor123", role: "editor", name: "Priya (Editor)" },
  { username: "viewer", password: "viewer123", role: "viewer", name: "Sam (Viewer)" },
];

export function validateCredentials(username, password) {
  return MOCK_USERS.find(
    (u) => u.username === username && u.password === password
  );
}
