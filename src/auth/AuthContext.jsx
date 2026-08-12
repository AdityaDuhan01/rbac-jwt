import { createContext, useContext, useState, useEffect } from "react";
import { createToken, decodeToken, isTokenExpired } from "./mockJwt";
import { validateCredentials } from "./mockUsers";

const AuthContext = createContext(null);
const STORAGE_KEY = "auth_token";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, restore session from localStorage if a valid,
  // non-expired token is present — this is the "stateless session"
  // behaviour: the server never stores session data, the token does.
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && !isTokenExpired(stored)) {
      const payload = decodeToken(stored);
      setToken(stored);
      setUser({ username: payload.username, role: payload.role, name: payload.name });
    } else if (stored) {
      localStorage.removeItem(STORAGE_KEY);
    }
    setLoading(false);
  }, []);

  function login(username, password) {
    const match = validateCredentials(username, password);
    if (!match) {
      return { success: false, error: "Invalid username or password" };
    }
    const newToken = createToken({
      username: match.username,
      role: match.role,
      name: match.name,
    });
    localStorage.setItem(STORAGE_KEY, newToken);
    setToken(newToken);
    setUser({ username: match.username, role: match.role, name: match.name });
    return { success: true };
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setToken(null);
    setUser(null);
  }

  const value = {
    token,
    user,
    isAuthenticated: Boolean(user),
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
